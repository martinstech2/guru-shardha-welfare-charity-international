# Guru Shardha Welfare Charity International

Independent Next.js App Router website. Six main pages, four local articles, custom 404, sitemap, robots, contact API. No separate service or donation pages.

## Development
Node 22. Run npm install, npm test, npm run typecheck, npm run build, npm run dev. Edit organization data in lib/site.ts and article content in lib/articles.ts.

## Deployment
Repository: martinstech2/guru-shardha-welfare-charity-international. Vercel team: martins-tech2. Production branch: main. Use Next.js defaults. Set NEXT_PUBLIC_SITE_URL to verified production URL if system VERCEL_PROJECT_PRODUCTION_URL is unavailable. Do not change existing domains or DNS. Commit a lockfile following the first network-enabled installation.

## Forms and donations
Both inquiry forms use app/api/contact/route.ts. Enable only with project-specific RESEND_API_KEY, CONTACT_FROM_EMAIL (verified sender), TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY (approved hostnames). Without them the form is disabled and direct email/phone available. The server validates origin, request size, fields, CAPTCHA, and provider acceptance. Confirm actual mailbox delivery before enabling publicly. No payment details collected. Donate appears only if DONATION_URL is an approved HTTPS destination.

## Sources and content review
Reference: https://www.solutionalliance.ca/ (homepage accessible; internal pages could not be retrieved). Organizational content: https://gurushardhawelfarecharity.com/ and its About, Blogs, Contact, Privacy and Donate pages. No unverified dates, statistics, awards, partner logos, office locations, social profiles or donation accounts. City labels indicate contact regions, not offices. Original logo URL preserved; verify logo and photo permissions/content and replace with approved local assets when available. Stock images are illustrative. Review policy and article copy before final organizational approval. No publication dates have been invented.

## QA
Run npm test, npm run typecheck, npm run build, then BASE_URL=http://localhost:3000 EXPECT_FORM_DISABLED=1 npm run smoke. Check all routes at mobile/tablet/desktop widths, links, menu, filters, accessibility, images and Lighthouse. Confirm actual deployment status before reporting success. No paid services or database required.
