# Ethereal design brief

Ethereal is a digital template catalogue for people choosing a small website for an invitation, surprise, or keepsake. The main action is **Browse templates**.

## Visual direction

Build on the approved modern stationery-shop direction. Use flat warm ivory, near-black ink, and a muted red-plum accent. Pair Instrument Serif with DM Sans as a starting point. Keep consistent page edges, visible focus rings, restrained hover transitions, and a reduced-motion treatment. Use actual screenshots of the demos for the catalogue. Use licensed photography where it serves the demo content and track credits.

- **Opening screen** · “Website templates for celebrations and keepsakes” alongside one large template screenshot. Show the collection size from the catalogue data and one primary link into the collection. Give the hero a brief entrance.
- **Collection** · “Browse templates” above a labelled search and occasion filters. Use a consistent screenshot-led card with the template name, category, and a link to its demo. Use three columns on wide screens, two on medium screens, and one on phones. Keep the collection browsable with JavaScript disabled.
- **Demo** · A slim Ethereal bar with “Back to templates” above the full sample site. The demo has its own visual identity and credible fictional content. Plan one distinctive composition per layout, such as a full-width photo followed by a typeset invitation or a photo sequence paired with a personal note.

## Approaches

- **Built-in Astro demos** are the proposed default. Visitors can open a working page and share its URL. Reusable layouts keep the starter collection manageable.
- **External links** would suit a directory of websites maintained independently and would depend on those sites staying available.
- **Screenshot-only previews** would simplify adding entries but would limit visitors to a still view of the design.

Built-in demos are a design assumption for approval. The visual direction was approved in conversation.

## Catalogue and behaviour

- Start with twelve templates across weddings, birthdays, anniversaries, friendship, gatherings, and keepsakes. Use three reusable page layouts with variations in typography, palette, and imagery.
- Keep the editable template records in one typed data source. Give each record a stable slug, title, category, style tags, thumbnail, layout, and demo content. Generate static Astro routes at `/templates/[slug]/`.
- Enhance the static collection with client-side search against titles, occasions, and style tags. Combine search and category filters, show a result count, and offer a reset when there are no matches. Keep filter state in the URL so a visitor can share a result view or return to it from a demo. With JavaScript disabled, show the full collection and its working demo links.
- Keep the first release focused on browsing and previewing. Editing, accounts, checkout, and publishing personalised sites are outside this release.

## Verification for implementation

Run the Astro production build and check that all twelve demos open from the catalogue. Exercise search, filter combinations, reset, and the return journey. Review the rendered pages at 1440, 1024, 768, and 390 pixels, with an additional 320-pixel overflow check. Check keyboard navigation, reduced motion, image loading, and the design-taste browser gate against the built Astro pages.
