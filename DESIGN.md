# DESIGN.md · Triano Nurhikmat portfolio

Direction for anyone (human or agent) changing the UI. Read this before `antislop`.

## Identity

- **Who it is for:** recruiters, enterprise customers, and students who want to know what Triano has built and how to reach him.
- **Personality:** a statistician who ships. Calm, concrete, evidence over claims.
- **Brand:** personal name first, AnoTechHub ("Stay TechUp") as the companion brand in the header and footer.

## Decisions and reasons

| Decision | Reason |
|---|---|
| Cream background `#f8f4e9`, paper cards `#fffdf8`, light mint bands `#eef7f3` | Same surfaces as the INSTAT 2026 deck, so the portfolio and the talk read as one brand. Sections alternate cream and mint so the page has rhythm without dark and light fighting each other. |
| Navy `#062d43` for text and headings | Brand navy. 14:1 on cream. |
| Teal ink `#06666c` for keywords and accents | AnoTechHub teal darkened to pass AA on cream (about 6:1). Used for one keyword per heading, small labels, and icons. |
| Coral `#bb4329` for the primary button only | Matches the deck: coral is reserved for the main action. White text on it passes AA. |
| Turquoise `#05d8c5` | Only inside the logo mark. Not used as UI color on the light theme. |
| Teal `#087e85` | Behind the portrait photos, same as the deck. |
| Inter | Kept by owner decision. Neutral and legible at small sizes. |
| Lucide icons | Kept by owner decision (antislop R-04 override recorded 2026-12-13). Used only where the icon names the content (mail, phone, degree, award). |
| Portrait cutout on teal | Same photo and treatment as the INSTAT 2026 deck, so the person is recognisable across channels. |
| Radius `rounded-xl` to `rounded-3xl`, not pills | Pills are reserved for nothing; badges use `rounded-md`. |
| Motion | Sections fade in once on scroll to pace a long single page. No hover lifts. All motion respects `prefers-reduced-motion` via `MotionProvider`. |

## Content rules

- Every fact comes from the CV or the INSTAT deck. No numbers without a source.
- Client projects are labelled as delivered at Datalabs, before Cloudera.
- No CV download until a CV that includes Cloudera exists in `public/`.

## Open items

- Master AnoTechHub logo file (current `brand-mark.png` is a recreation from the deck).
- Share image for Open Graph and Twitter.
