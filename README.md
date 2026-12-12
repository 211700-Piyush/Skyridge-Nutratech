# Skyridge Nutratech — React frontend only

This project is the static React storefront for hosting at `https://healthintech.in`. The Express/MongoDB backend has been removed.

## Local development
- Install Node.js 20 or newer.
- From the project root run `npm run install:client`, then `npm run dev`.
- Open the local Vite URL shown in the terminal.

## Production build
Run `npm run build`. Upload the **contents of `client/dist/`** to the document root of `healthintech.in` (usually `public_html/`). The `.htaccess` file is included for Apache/cPanel SPA route fallback. Enable HTTPS.

## Included frontend pages
Home, Shop all, Human nutrition, Animal nutrition, product categories, product detail, cart, checkout, wishlist, guest profile, About, Facility, Certifications, Facility tour, Private label, Contact, Delivery information, Privacy policy, Terms & Conditions, and not-found route.

## Frontend-only behaviour
- Dark theme is the default; the header theme toggle switches to light mode and stores the preference locally.
- Original supplied intro animation files are preserved unchanged and play on each fresh page visit/load. Skip and replay are supported.
- Cart data is stored in browser local storage. Checkout prepares an order summary in WhatsApp to the published Skyridge contact number; the visitor must send it. No online payment or server order record is created.
- Contact form prepares an email using the visitor's email application. It does not submit to a server.
- Guest profile is browser-local and is not secure authentication.
- Product details and prices are taken from the supplied site build's product data. Where scientific studies, full composition or exact usage directions were not supplied, the page explicitly asks visitors to consult the current manufacturer label/documentation. Generic supporting images in the product gallery are contextual images, not verified alternate photographs of the specific SKU. Replace them with real product photos before launch.
- Verify all product prices, images, specifications, claims, certificates, policies, social links and contact details with Skyridge before production.

## Updated shopping bag and product details

- Product cards and product detail pages use explicit button handlers to add items to the bag.
- The bag count updates immediately; repeated additions merge into the existing line item.
- Quantity controls on product detail and bag pages support increment/decrement (minimum 1 on the product page; remove a line from the bag with the trash button).
- Bag contents are saved in browser localStorage and restored on refresh. Invalid stored JSON is handled safely.
- Product detail accordions now include Description, Scientific Studies & Technical Documents, Directions for Use, and Composition.
- Product-specific claims and directions are based on the public catalogue details available during this update. If a complete composition, dosage schedule, pack size, or study document was not published, the page explicitly asks the customer to confirm it with Skyridge instead of inventing information.
- Secondary gallery images are illustrative category images, not verified photographs of each exact SKU.

Run `npm run dev` from this project folder for local development, or `npm run build` followed by `npm run preview` to test the production build locally.


## Product catalogue and product details

The frontend catalogue includes 40 individually identified product records based on the supplied project catalogue and the publicly indexed Skyridge product listings available during this update. Each product has its own detail page with a description, key product information, pack size where published, scientific/technical-document status, directions and composition. Where source listings do not disclose a complete detail, the page says so and directs customers to the current label or Skyridge rather than inventing information. Three products marked “Not for sale in India” are displayed as export-only enquiries and cannot be added to the Indian shopping bag.

Product pages include a “Read product details aloud” control using the browser's built-in text-to-speech feature. Browser voice availability depends on the device and browser.
