# RichDumash’s Clothing

## Run the storefront

Serve the project directory with a static file server. The site uses plain HTML, CSS and JavaScript and has no build step. The Supabase client is loaded from a CDN when the admin studio connects.

For local development, serve this directory with any static file server, for example `python -m http.server 8000`, then visit `http://localhost:8000`.

## Project files

- `index.html` contains the page structure and contact details.
- `styles.css` contains the responsive layout and visual styles.
- `motion.css` and `motion.js` contain motion effects and reduced-motion handling.
- `art.js` contains the original SVG category illustrations.
- `app.js` contains category data, SVG icons, filters, the enquiry bag and WhatsApp links.

## Supabase and admin studio

The storefront supports a public Storage bucket named `storefront`. Product photos are stored under their section names. The published catalog and founder story are stored as `catalog.json` and `profile.json` in the same bucket.

1. Create a Supabase project and a public Storage bucket named `storefront`.
2. Create the owner’s email/password account in Supabase Auth.
3. Have the project administrator configure Storage permissions so the public can read published content and only the designated owner can write to this bucket. These permissions are required before the dashboard can publish.
4. Set `supabaseUrl` and `supabaseKey` in `config.js` using the project URL and publishable key (or legacy anon key). Never put a secret or service-role key in the website.
5. Open `admin.html`, sign in, and publish a product with a photo and section. Use the founder’s story form to publish her name, biography and portrait.

No database tables or SQL migrations are required by this implementation. The dashboard writes the catalog as a single file, so use one editor at a time. Removing a product removes it from the catalog; its uploaded image remains in Storage for manual cleanup. Use a static host with HTTPS for deployment.

Each product has an In stock, Out of stock or New stock arriving status. Incoming products can include an expected arrival note. Out-of-stock products cannot be added to the enquiry bag.

The optional product price is entered in Ghana cedis and stored as integer pesewas. The storefront displays it on product cards and includes an estimated total in the bag and WhatsApp enquiry. Leave the price blank for “Price on request”.

The public navigation includes a full-screen mobile menu and one shopping page at `shop.html`. The homepage shows the first four published products and category shortcuts. Each shortcut opens the shop with that category selected. The shop contains the full catalog, filters, bag and WhatsApp enquiries. Contact details live in the homepage footer.

For Hoodies, Jeans and Shirts, select available sizes from S, M, L, XL and XXL in the editor. Customers choose a size before adding the item to the bag. Existing clothing products need to be edited to add sizes.

The founder’s story form reports whether portrait upload or story saving failed. If saving fails, keep the displayed error message for troubleshooting. The story is published to `profile.json` in the same bucket.

With no Supabase configuration, the storefront displays illustrative categories and the admin page explains how to connect. Once configured, the storefront displays the published catalog, including an empty state before the first upload. Product images must be JPG, PNG or WebP, up to 5 MB.

## Store configuration

Edit `storeConfig` at the top of `app.js` to set the WhatsApp number and add full TikTok and Snapchat profile URLs. Empty social URLs display disabled icons. The bag stores category quantities in the browser and opens a WhatsApp enquiry. It does not process payments or track stock.

The collection currently shows illustrative categories, without invented prices or stock. Replace the artwork with approved product photography and add verified product details when the client supplies them. Keep SVG icons and accessible labels.

Website handoff for the RichDumash’s Clothing storefront.

## Client brief

Build a polished, responsive clothing and accessories storefront. The flyer lists hoodies, sneakers, slippers, spectacles, watches, jeans, shirts, bags and caps. It advertises delivery and online shopping.

Client contact from the flyer: call or WhatsApp **0554525568 / 0596762329**. Location shown: **Ablekuma–Afuaman** (verify spelling with the client before publishing).

## Design direction

- Use the flyer’s deep burgundy and pink as brand accents, with clean typography and generous space.
- Use SVGs for every icon, including TikTok and Snapchat. Social URLs will be supplied later; keep them configurable and avoid dead links.
- Aim for restrained frosted-glass surfaces with translucent backgrounds, backdrop blur and readable contrast.
- Add purposeful motion to navigation, product cards and interactive controls. Respect `prefers-reduced-motion`.
- Keep the design authentic and editorial. Avoid generic AI imagery, excessive gradients and decorative clutter.

## Handoff

- Treat the flyer as a brand and product reference. Obtain approved product photos and copy for the live site.
- Confirm social URLs, product inventory, pricing, ordering and delivery details with the client before launch.
- Keep icon assets reusable and accessible. Give icon-only controls accessible names.
- Check mobile layouts, keyboard navigation, reduced motion and contact links before shipping.
