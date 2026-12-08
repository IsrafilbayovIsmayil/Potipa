# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Local people in Blanes** ordering a cake for a birthday or a family celebration. They browse the cakes and prices, then message the shop.
- **Couples planning a wedding** who want the wedding cake, and often a sweet table or catering, taken care of.

Tourists and walk-in café guests are not a primary audience for the site (confirmed with the owner's developer, 2026-12-07).

## Product Purpose

**Primary goal (stated by the developer, 2026-12-08): sell large wedding cakes and made-to-order cakes.** Every page leads with weddings and custom cakes; the everyday cakes, the shop and everything else come after. The look is premium (fashion-house restraint, in the spirit of Prada) in the shop's own colours and logo.


The website of PoTiPa, Pastelería & Dolcería, an artisan pastry shop at Rambla de Joaquim Ruyra 3, Blanes (Girona). It shows the cakes the shop really makes, with real prices, and gets people to place an order or ask for a wedding quote. Success is a message from a customer who already knows which cake or what kind of design they want.

## Positioning

- Multi-layer cakes: five or six layers in one cake (sponge, cream, cheesecake, a crunchy layer, jam or mousse), as listed on the shop's own posters.
- Everything is made by hand by the owner, who is the pastry chef, in Blanes.
- Any design to order: the customer's idea, example photos, writing, toppers.
- Weddings from start to finish: the design, a tasting of the fillings, delivery, plus sweet tables and sweet and savoury catering.

## Operating Context

- Orders come in through **Instagram direct messages** (@potipa.blanes), **WhatsApp** (+34 664 337 999) and **in person** in the shop. The developer believes most come through Instagram and WhatsApp; to be confirmed with the owner (2026-12-08). The site leads with WhatsApp (pre-filled messages) and links Instagram everywhere it shows contact details. The site's forms (wedding enquiry, cake builder) send enquiries to the admin with push notifications.
- Opening hours: Tuesday to Saturday 10:00–14:00 and 16:30–20:00, Sunday 10:00–14:00, closed Monday (lib/shop.ts).
- Instagram: @potipa.blanes.
- Languages: Spanish (default), Catalan, English, Russian.

## Capabilities and Constraints

- Catalogue of fixed cakes with prices in euros, made-to-order cakes, wedding cakes (two tiers from 325 €, three tiers from 580 €).
- Cake builder at /tartas/crear: size, filling layers, frosting, decoration, then an enquiry. Price shown as "desde" by size only; the owner has not given a pricing formula yet.
- Admin with orders, enquiries and Web Push notifications.
- Next.js 15 on Vercel; Neon Postgres when configured.
- Must stay fast on phones: the developer has rejected heavy, laggy versions before.
- Open: example-photo upload in the builder needs a Vercel Blob store the owner has not created yet; pricing formula for the builder; availability toggles in the admin.

## Brand Commitments

- Name: PoTiPa (also written POTIPÁ on the wedding material: "POTIPÁ Wedding Cakes", "Tartas personalizadas artesanales").
- The logo appears only in the header, top left.
- The salmon colour of the logo (#e85353) is the owner's favourite; white dominates the site and salmon is an accent.
- Cakes are always shown whole, never cropped, and never inside boxes or squares.
- Only real content: no invented testimonials, years, services or prices.

## Evidence on Hand

- Cake photos, cut-outs and posters: public/img/cake, public/img/full, public/img/real, public/img/insta.
- Videos: public/video (turntable clips, the process clip, the orchid wedding cake, the wedding stand with the owner).
- Real prices in lib/products.ts; the tall 2.5 kg line is 100 € for 15 people.
- No customer reviews, press or awards are on hand. Do not invent them.

## Product Principles

- Show the real cake, whole, before anything else.
- Every price and claim must come from the shop.
- One tap to WhatsApp from wherever a visitor decides.
- Fast on a phone over a slow connection, always.
