# Sahaay — customer-support demo

Sahaay is a small classroom demo of a customer-support page, built with React and Vite.
It supports **Meadow & Co.**, a made-up shop.

**Everything on the page is demo data.** There is no live AI, no login, and no database
connection in the app. Sahaay's replies are pre-written answers picked by matching keywords.

## What's on the page

- A home page with three sample FAQ cards (orders, returns, passwords)
- A chat area: click a card or type a message, and Sahaay replies
- "Demo data" labels so nobody mistakes it for a real service

## Run it on your computer

You need [Node.js](https://nodejs.org) installed. Then, in this folder:

```sh
npm install     # download the packages the site needs (first time only)
npm run dev     # start the site, then open http://localhost:5173
```

Press `Ctrl + C` in the terminal to stop it.

## Other commands

```sh
npm run lint    # check the code for common mistakes
npm run build   # make a production copy of the site in the dist/ folder
```

## Database (prepared, not connected)

`supabase/migrations/` holds a SQL file that sets up an FAQ table in Supabase,
with three fictional rows. The app does not use it yet.
