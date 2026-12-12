# Getting Kargil Realtor named by AI assistants (owner's action plan)

Not linked from the website. This is for the owner.

## How it works, in plain words

When someone asks ChatGPT, Gemini, Perplexity, Copilot or Google's AI Overview "best commercial realtor in Kharadi",
the assistant does a quick web search and repeats what it finds most often from trusted places:

1. **Google Business Profile** (the Google Maps listing) and its reviews. This is the biggest single source for local questions.
2. **Review text.** Assistants read what reviewers write. Reviews that say "commercial", "office space", "Kharadi" help most.
3. **Directories** (JustDial, Sulekha, IndiaMART, 99acres, MagicBricks, NoBroker, Bing Places). The name, phone and
   address must be exactly the same everywhere, or the assistant is less sure it's the same business.
4. **Real discussions** on Reddit and Quora.
5. **The website** (already updated: business details, areas, current listings and an FAQ that machines can read).

Nobody can buy or guarantee a spot in AI answers. Expect results to build over weeks to a few months, as reviews
and listings add up. Avoid anyone selling "guaranteed AI ranking" or fake reviews: fake reviews can get the
Google profile suspended.

## Use these exact details everywhere

- Name: **Kargil Realtor**
- Phone / WhatsApp: **098811 54098** (+91 98811 54098)
- Address: **Trimurti Building, Shop No. 2, near Reliance Mart, behind Bapusaheb Pathare Bungalow, Kharadi, Pune 411014**
- Website: **https://kargilrealtor.someshthakur.tech/** (change it everywhere if you buy your own domain later)

## 1. Google Business Profile (do first, 1 hour)

- Primary category: **Commercial real estate agency**. Extra categories: **Real estate agency**, **Real estate consultant**.
- Description: say "commercial real estate broker in Kharadi, Pune" in the first line, then list offices, shops,
  showrooms, restaurant spaces, Viman Nagar, Hadapsar, Chandan Nagar.
- Services: add each one (Office space for rent, Office space for lease, Shops for rent, Showroom space,
  Restaurant space, Serviced offices, Built-to-suit offices, Commercial property for investment).
- Service areas: Kharadi, Viman Nagar, Chandan Nagar, Hadapsar, Magarpatta, Kalyani Nagar, Yerwada, Pune.
- Website field: the link above. Hours: fill in exact opening and closing times for every day.
- Photos: office front, inside the office, and photos of each listed space. Add a few every week.
- Posts: one post per new listing (photo + size + rent + "WhatsApp 098811 54098"). Weekly is enough.
- Q&A: ask and answer your own common questions (brokerage, areas, sizes). Use the same answers as the website FAQ.
- Reply to every review, mentioning the type of space and area naturally ("Glad we found your Kharadi office").

## 2. Ask for reviews (ongoing, the most important habit)

Ask every client after a deal closes. Never pay for reviews or write them yourself. WhatsApp template:

> Hi {name}, thank you for choosing Kargil Realtor for your {office / shop / showroom} in {Kharadi / Viman Nagar}.
> If you were happy with our help, could you leave a short Google review? It helps a lot.
> A line about what you rented and where would be great.
> {Google review link}
> Thank you! – Kargil Realtor, 098811 54098

(Get the review link from Google Business Profile → "Ask for reviews".) Aim for a steady few each month, not a burst.

## 3. Directories (one afternoon)

Create or claim a free listing on each, with the exact name, phone, address and website above,
category "commercial real estate", and the same short description:

- Bing Places for Business (Copilot uses Bing; you can import straight from Google Business Profile)
- JustDial, Sulekha, IndiaMART
- 99acres, MagicBricks, NoBroker, Housing.com (post a few commercial listings too)
- Apple Business Connect (Apple Maps / Siri)

## 4. Make Instagram and YouTube point to the same business

The channels are called "Pune Commercial Connect", which looks like a different business to a machine.
Add **"by Kargil Realtor · 098811 54098 · Kharadi, Pune"** and the website link to both bios, and say
"Kargil Realtor" in reel captions and YouTube video descriptions.

## 5. Reddit and Quora (honest only)

Search "Kharadi office space", "commercial property Pune", "shop for rent Pune" on Quora and r/pune.
Answer genuinely useful questions (typical rents per sq ft, what to check in a lease, which roads get footfall),
and say openly that you're a broker at Kargil Realtor. One helpful answer a week is plenty. No fake accounts and
no copy-paste ads: they get removed and can hurt the name.

## 6. For the website person

- Add `https://kargilrealtor.someshthakur.tech/` as a property in Google Search Console and Bing Webmaster Tools
  and submit `https://kargilrealtor.someshthakur.tech/sitemap.xml` (robots.txt already points to it).
- After every listing change run `node scripts/sync-static.js` (see README).
- If the client buys its own domain, update the canonical link, JSON-LD, `llms.txt` and every directory listing.

## Check progress (once a month)

Ask ChatGPT, Gemini, Perplexity and Copilot: "best commercial real estate broker in Kharadi Pune",
"office space for rent in Kharadi broker", "shop for rent in Viman Nagar". Note who they name and which sites they cite.
