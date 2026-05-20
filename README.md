# Cavada Coffee Shop - Node.js Express Server Project

A professional coffee shop web server project inspired by Dave Gray's Node.js and Express tutorial repositories.

## What is included

- Node.js + Express server
- EJS server-side rendered pages
- MVC structure: routes, controllers, views
- Static public files: CSS and JS
- Custom middleware: request logger and error handler
- REST API for menu products
- Auth controller with bcrypt + JWT demo logic
- Role verification middleware
- Mongoose Product model
- Coffee shop design inspired by modern Webflow coffee templates

## Run the project

```bash
npm install
cp .env.example .env
npm run dev
```

Open:

```text
http://localhost:3500
```

## Useful URLs

```text
/                 Home page
/products         Coffee menu page
/about            About page
/contact          Contact page
/admin            Admin page demo
/api/products     Products JSON API
/auth/login       Auth login endpoint demo
```

## Demo login body

POST to `/auth/login` with JSON:

```json
{
  "user": "admin",
  "pwd": "coffee123"
}
```

This is an educational project. It is original code organized in the style of the Dave Gray learning path, not a copied website.
