# Editorial identity redesign — preview only

Production baseline: 3a004a627bc8c20d08a1a5448dabf5d53eb91936. The deployed six pages returned HTTP 200 through authenticated Vercel HTTP fetch. Source inspection identified repetitive grid layouts, icon-only initiatives, repeated photos, very similar internal page heroes, four-column footer and negligible motion. Browser rendering and direct reference-site inspection were unavailable; reference and organization search excerpts were reviewed. Existing logo URL preserved; palette is provisional pending visual logo verification.

Design direction: warm paper, burgundy ink, clay accents and ochre details; locally bundled Fraunces and Manrope; asymmetrical hero typography overlapping large photography; image-first initiative editorial layout, differentiated story, mission and values sections, journal rows, redesigned mobile navigation, custom footer. No invented stats, partners or locations. No new pages.

Photography: see lib/photography.ts for 21 distinct Pexels photo IDs, descriptive alt text, credit and intended crop. Source pages can be located at https://www.pexels.com/photo/{id}/. License: https://www.pexels.com/license/. The photos are illustrative, not records of actual charity clients, programs or staff. Verify final image crops, permissions and delivery in preview before approval. Original logo remains remote. Stock images use Next image optimisation, direct CDN fallback and a descriptive error state if both fail. No new external runtime payment or analytics service.

QA: build and authenticated preview HTTP check are required. Interactive browser screenshots, keyboard testing, animation timing and live email delivery must be reported separately. Do not merge or promote without approval.
