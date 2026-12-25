---
summary: A web app for Saiko Pesca to check prices with a phone camera, maintain the catalog, and request and print price tags.
coverAlt: Price tag requests screen, with three pending requests and buttons to complete or cancel them
---

## The problem

At the Saiko Pesca counter, finding the price of a product depends on manual lookups, notes and internal messages. Price tag requests follow a separate path.

## The solution

I'm developing Saiko System so that salespeople can scan a barcode with their phone camera and see the product's price, description and variations. When the camera doesn't help, they can type in the code.

![Scanner screen on a phone, with the price of a backpack and the button to request a price tag](./scanner.png)

From the same screen, they can request a price tag, with or without a price adjustment. Admins see all the requests, print the tags and mark them as complete. When a request with an adjustment is completed, the catalog price is updated.

![Product catalog, with brand, name, category and actions](./produtos.png)

The app can be installed on phones and computers.

## Technical decisions

- **Printing without exposing the store's network.** The API is on the internet and can't reach the printer. A program on a computer in the store asks the API whether there are tags to print and sends them to the printer over the local network, without opening ports on the router.
- **Permissions on the server.** The difference between admins and staff is checked in the API, not just hidden on the screen.
- **Simultaneous actions.** Two identical product entries sent at the same time create only one product, and two price changes are recorded in sequence in the history. Automated tests cover these cases.
- **One code, one product.** The database prevents the same barcode from pointing to two items.

## Quality

The project has API tests that run against a real PostgreSQL database, UI tests and an end-to-end test, from adding a product to completing a request. They run on GitHub Actions for every pull request.

I also keep a [log of resolved problems](https://github.com/douglasshinzato/saiko-system/blob/main/bugs-resolvidos.md) (in Portuguese), with the symptom, cause and solution of each one.

## Current status

The project is in development. Today the store makes its price tag requests in [Price Tagger](/en/projects/price-tagger). Saiko System already has this feature, connected to the catalog.

*The app is in Portuguese, and the screenshots use fictional data.*
