# BookSaw Book Store (MERN)

A Book Store with Customer, Seller and Administrator roles, built with MongoDB,
Express, React and Node.js on the BookSaw HTML template.

## Setup

You need Node.js 20.12 or newer, and MongoDB (installed locally, or a free MongoDB Atlas cluster).

    npm install
    cp .env.example .env      (Windows: copy .env.example .env)

Edit `.env`:

- `MONGO_URI`: your database address (the default is a local MongoDB)
- `JWT_SECRET`: any long random text
- `ADMIN_SIGNUP_CODE`: a code you choose; it is required to register an admin

Then:

    npm run build
    npm start

Open http://localhost:5050. The template's books are added automatically on first start.

While editing code, run `npm run dev:client` and `npm run dev:server` in two terminals.

An internet connection is needed in the browser: Bootstrap loads from a CDN, as in the template.

## First accounts

Click **Account**, then **Sign up**, and pick Customer, Seller or Admin.
Admin also asks for your `ADMIN_SIGNUP_CODE`.

## Features

| Role | Features |
| --- | --- |
| Visitor | Home page, store, search, genre filter, sorting, book details, cart, newsletter |
| Customer | Register/login, profile, wishlist, shipping details, cash on delivery or demo card payment, order history and status |
| Seller | Register/login, add (with cover upload), edit and delete own books, view orders, update order status |
| Admin | Register/login, dashboard counts and chart, edit/block/delete users and sellers, view their orders, edit/delete books |

Card payment is a demonstration. No money is charged, and only the last four digits are sent and stored.

## Structure

    server/models        MongoDB (Mongoose) schemas
    server/controllers   application logic
    server/routes        REST API (/api/...)
    server/middleware    login and role checks
    client/src           React app (Layout.jsx and pages/Home.jsx hold the template markup)
    client/public        template files, copied unchanged, plus app.css for the new pages

## Changes compared with the static template

- The home page books come from the database.
- Links and buttons that did nothing now work (Account, Cart, search, "Our Store", footer account links).
- Book covers and titles link to a details page.
- `js/script.js` behaviour is done inside React (`client/src/App.jsx`).
- The other items in the "Pages" menu still go to Home, as in the template.

Passwords are hashed with scrypt and logins use signed JWT tokens (both via Node's `crypto`).

Template by TemplatesJungle (https://templatesjungle.com/). Keep the footer credit; see
`client/public/template-license.txt`.
