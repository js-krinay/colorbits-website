---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/services.astro","src/pages/products.astro","src/pages/about.astro","src/pages/contact.astro"]
---

# Surface: Colorbits marketing site (all five pages)

Mode: Persuade. Audience: business owners, club and event organisers, small brands ordering branded apparel in bulk. Action: start a quote (hero quote starter → full quote form on /contact). Proof on hand: none beyond the logo; no photos, testimonials or figures may be invented. Constraints: PRODUCT.md, the spec, staging noindex.

## Direction contract

THESIS: The site is a print coming off the press. Every section is one ink pass laid flat on cotton, and where inks overlap they multiply, exactly like the logo's waves. It refuses the category page: photo-of-folded-tees hero, icon tiles, testimonial carousel.

OWN-WORLD: Cool cotton ground #F6F6F6 (never cream) with charcoal #303034 type. The five logo inks (teal, coral, orange, mustard, navy) at full strength as flat fields with `mix-blend-mode: multiply` where they cross; never tints, never gradients. Registration crosshairs mark section corners; halftone dot fields carry tone; separation labels ("PASS 03 · MUSTARD") in condensed caps act as section kickers. Display: Archivo at expanded width, black weight; labels: Archivo condensed; body: Figtree. Buttons are solid ink blocks with square corners and a 2px offset misregistration shadow in a second ink on hover.

STORY: The visitor sees colour laid on fabric with precision, understands Colorbits prints, embroiders and transfers onto anything they wear or hand out, and starts a quote in two selects.

FIRST VIEWPORT: Left seven columns: the headline set huge in expanded Archivo, its lines in different inks, overlapping with multiply. Corner crosshairs frame the hero. Right five columns: the quote starter on a solid navy ink panel labelled as the final pass (product select, quantity select, coral "Start my quote" block). Phone number visible in the header. The bottom edge shows a row of five overlapping ink swatches leading into services.

FORM: Ink Passes (screen-print colour separations); position 1 on my ordered list (Impeccable's pick, chosen by the user); seed:6580169583148516. Signature interaction: on load the headline's ink layers slide from misregistered into register (static and registered under prefers-reduced-motion). Motion grammar: short, mechanical, press-like (ease-out, 300–500ms), once per section on entry.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

Real photos of Colorbits' work (stock placeholders, labelled); client-confirmed claims (TODO(client) in src/config/site.ts).
