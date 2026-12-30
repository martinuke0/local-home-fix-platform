# Local Home Fix Platform

Practical, deployable platform targeting US markets where home service demand (HVAC, garage door repair, roofing) massively exceeds supply.

## Market Opportunity
- **Florida**: Highest skilled trades demand pressure (score 95/100). Garage door repair in Fort Lauderdale: 2,820 searches/mo, low competition (leader reviews ~64).
- **Arizona, Texas, Georgia**: Strong HVAC/AC repair gaps due to heat, growth, older housing stock.
- Home services market ~$700B. High CPC ($40-70) means customers are valuable.
- Data from Town Demand / Google search volumes vs local competition.

## Profit Model
- Charge 15-20% commission on bookings or flat monthly for providers.
- Average job: $250-500. At 50 jobs/month: $1,875-$5,000 revenue.
- Low CAC via targeted local SEO + Google Ads in gap towns.
- Scalable to multiple metros.

## Action Plan to Start
1. Deploy this repo to Vercel (1-click).
2. Add Stripe for payments / deposits.
3. List 5-10 local independent techs in Fort Lauderdale / Phoenix via Google Maps + Facebook groups.
4. Run Google Ads on "garage door repair near me" in target ZIPs. Budget $500/mo test.
5. Collect reviews, expand to AC repair.
6. Add SMS notifications (Twilio).
7. Goal: 20 bookings/month in 60 days.

## Tech
- Next.js 14 App Router + Tailwind
- Client-side booking form (extend with API routes + DB)
- Clean, KISS, enterprise patterns (separation of concerns)
- Easy to fork and customize for other services.

## Deploy
```bash
npm install
npm run dev
```
Push to Vercel for production.

Solve real problems: people can't get a garage door fixed for days. Techs can't find steady work. This connects them.
