"""Refresh the site's public YouTube card data from the official Atom feed."""

import base64
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

BRANCH = "video-feed"
CHANNEL = "UCc0yTM7BtKaduW3wOMHuIwA"
FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL
FEED_RETRY_DELAYS = (5, 15, 30)  # seconds to wait before each retry
ATOM = {"atom": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def read_uploads(xml):
    result = []
    seen = set()
    for entry in ET.fromstring(xml).findall("atom:entry", ATOM):
        video_id = entry.findtext("yt:videoId", "", ATOM)
        title = entry.findtext("atom:title", "", ATOM).strip()
        if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id) or not title or video_id in seen:
            continue
        seen.add(video_id)
        result.append({"id": video_id, "title": title})
        if len(result) == 3:
            return result
    raise ValueError("The YouTube feed returned fewer than three valid uploads")


def is_transient(error):
    """YouTube's feed briefly answers 5xx or 429, or times out, now and then."""
    if isinstance(error, urllib.error.HTTPError):
        return error.code == 429 or error.code >= 500
    return isinstance(error, (urllib.error.URLError, TimeoutError, ConnectionError))


def fetch_feed():
    """Return the feed body, or None if YouTube stays unavailable after every retry."""
    request = urllib.request.Request(FEED, headers={"User-Agent": "KargilRealtorVideoFeed/1.0"})
    for attempt, delay in enumerate((0, *FEED_RETRY_DELAYS), start=1):
        if delay:
            time.sleep(delay)
        try:
            with urllib.request.urlopen(request, timeout=20) as response:
                return response.read(1_000_000)
        except Exception as error:
            if not is_transient(error):
                raise
            print(f"YouTube feed attempt {attempt} failed: {error}", file=sys.stderr)
    return None


def main():
    xml = fetch_feed()
    if xml is None:
        # Keep the cards from the last good refresh; the next hourly run tries again.
        print("::warning::YouTube feed was unavailable after retries; keeping the current cards")
        return
    uploads = read_uploads(xml)

    repository = os.environ["GITHUB_REPOSITORY"]
    api = f'{os.environ["GITHUB_API_URL"]}/repos/{repository}/contents/youtube.json'
    headers = {
        "Authorization": "Bearer " + os.environ["GITHUB_TOKEN"],
        "Accept": "application/vnd.github+json",
        "User-Agent": "KargilRealtorVideoFeed/1.0",
        "Content-Type": "application/json",
    }
    with urllib.request.urlopen(urllib.request.Request(f"{api}?ref={BRANCH}", headers=headers), timeout=20) as response:
        current = json.load(response)

    if json.loads(base64.b64decode(current["content"])) == uploads:
        print("YouTube cards are already current")
        return

    payload = json.dumps({
        "branch": BRANCH,
        "message": "Refresh public YouTube uploads",
        "sha": current["sha"],
        "content": base64.b64encode((json.dumps(uploads, ensure_ascii=False, indent=2) + "\n").encode()).decode(),
    }).encode()
    update = urllib.request.Request(api, data=payload, headers=headers, method="PUT")
    with urllib.request.urlopen(update, timeout=20) as response:
        print(f"Refreshed {len(uploads)} YouTube cards (HTTP {response.status})")


if __name__ == "__main__":
    main()
