---
summary: A price tag request system that replaced pen and paper at Saiko Pesca, the store where I work. A team of 5 uses it every day.
coverAlt: Admin panel with three pending price tag requests
---

## The problem

At the store, price tag requests were made with pen and paper. It was easy to get the title, price or quantity wrong.

## The solution

I built Price Tagger for myself and my coworkers. Each person enters the product, the price, the quantity and whether there is a price adjustment, then follows the progress of the request.

![New request form, with product name, current price, adjustment and quantity](./novo-pedido.png)

Admins see the pending requests, check the history and complete or cancel each one. When there is an adjustment, the system calculates the new price. The history is searchable and has become the team's reference for past prices.

![Request details with the new price calculation](./detalhes.png)

## Results

- Used daily by a team of 5.
- More than 1,000 price tags processed.
- Paper requests replaced by a workflow with statuses and history.

## A real problem in production

Over time, new requests were being saved to the database but no longer appeared in the pending list or in the history. The cause was Supabase's default limit of 1,000 rows per query. I started fetching pending requests separately and paginating the history, and the workflow went back to normal.

## Technical decisions

- **Access control in two layers.** Employees and admins sign in to different areas, with routes protected on the server. In the database, PostgreSQL rules (Row Level Security) limit what each person can see and change.
- **Rules repeated on the server.** Actions validate the data with Zod and check who made the request before changing anything. Only pending requests can be edited or canceled.
- **Supabase instead of a custom API.** Sign-in, password recovery and the database come ready to use, which kept the focus on the request workflow.

## Next step

Price Tagger has no catalog: the name and price are typed in for every request. [Saiko System](/en/projects/saiko-system), now in development, brings together the catalog, the barcode scanner and the price tag requests.

*The app is in Portuguese, and the screenshots use fictional data.*
