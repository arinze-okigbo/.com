# SEO and Search Console notes

Canonical origin: `https://arinzeokigbo.com` (apex, no `www.`). Everything below is already implemented in code; the checklist at the end is what still needs a human with Search Console access.

## What ships

| Surface | Where | Notes |
| --- | --- | --- |
| Site metadata | `src/app/layout.tsx` | keywords, authors, creator, publisher, `robots` with `googleBot` (`max-image-preview: large`, `max-snippet: -1`, `max-video-preview: -1`), Twitter `site`/`creator`, `themeColor` light/dark media array, `viewportFit: cover`. |
| Per-route metadata | `src/lib/seo/page-metadata.ts` (`pageMetadata`) | One builder gives every route a canonical, Open Graph (`title`, `description`, `url`, `type`, `siteName`, `locale`, 1200x630 image with alt) and Twitter card. Writing posts use `type: "article"` with `publishedTime`. `/about` and `/` use `profile`. |
| Home JSON-LD | `src/lib/seo/profile-ld.ts` | `ProfilePage` (static `dateModified`), `Person`, Splita `Organization`, `WebSite` (`inLanguage`). |
| Breadcrumbs | `MinPage` `crumbs` prop, `src/components/seo/JsonLd.tsx` | `BreadcrumbList` on every subpage, Home first. |
| Articles | `src/app/writing/[slug]/page.tsx` | `BlogPosting` with author/publisher pointing at the `Person`. |
| Projects | `src/app/projects/[slug]/page.tsx` | `SoftwareApplication` for `nyc-live`, `CreativeWork` for the rest. |
| `robots.txt` | `src/app/robots.ts` | Allow all, sitemap and host declared. |
| Sitemap | `src/app/sitemap.ts` | `lastModified` and priorities: home 1.0; about, work, projects, writing, nyc-live, Splita 0.8; others lower. Article dates come from the post. Static pages use one hand-bumped date. |
| `llms.txt` | `public/llms.txt` | Entity summary and key routes. Queralt is listed as a previous role only. |

`sameAs` is exactly: LinkedIn, GitHub, X (`https://x.com/ArinzeOkigbo`), Substack. `src/lib/seo/seo.test.ts` asserts this, asserts that nothing under `src/` or `public/` references the retired social profile, and checks `llms.txt`.

When roles or the profile change materially, bump `PROFILE_MODIFIED` in `profile-ld.ts` and `SITE_UPDATED` in `sitemap.ts`. They are static on purpose; a build-time `new Date()` would tell crawlers everything changed on every deploy.

## Search Console checklist (manual)

No verification token is committed. Do not add a fake one.

1. Add a **Domain property** for `arinzeokigbo.com` (DNS TXT verification at the registrar) so `www`, `nyclive.` and protocol variants are covered. If DNS is not convenient, add a **URL-prefix property** for `https://arinzeokigbo.com/` and verify with the HTML-tag method; that token goes into `metadata.verification.google` in `layout.tsx` at that time.
2. Under **Sitemaps**, submit `https://arinzeokigbo.com/sitemap.xml`. Confirm the status is Success and the discovered-URL count matches the route list.
3. Use **URL Inspection** on `/`, `/projects/nyc-live` and one `/writing/<slug>`; run **Test live URL**, then **Request indexing** after the nyc-live launch.
4. Run the **Rich Results Test** (`https://search.google.com/test/rich-results`) on `/` (Profile page), a writing post (Article) and a subpage (Breadcrumbs). Also validate with the Schema Markup Validator. Warnings for optional properties are expected.
5. Check the **Page indexing** report after a week; `/lab/changelog` and `/projects/astra-hive` redirect to `/lab` on purpose and should not be indexed.
6. Optional: Bing Webmaster Tools can import the verified Search Console property.

## Things not done here

- Open Graph and Twitter images come from `/api/og` and the root `opengraph-image`; they were not redesigned.
- Core Web Vitals are guarded by the existing Lighthouse gate (`npm run check:performance`); this change set did not re-run it.
