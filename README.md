# Caffeine-tagon Website

Front-end prototype for the Caffeine-tagon café — built with React and Vite.

## Stack

- React 18
- Vite
- lucide-react (icon library)
- Plain CSS with a token-based design system (see `src/styles/globals.css`)

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (typically `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    layout/       Header, mobile navigation drawer, footer
    sections/      Hero, About, Menu, Signature Five, Gallery, Reviews, Visit, Social
    product/        Product card and product detail modal
    cart/           Cart drawer and cart line item
    checkout/       Checkout screen and order confirmation screen
    ui/             Toast notification and overlay backdrop
  context/
    CartContext.jsx    Cart state: items, quantities, totals, order numbers
    UIContext.jsx       Overlay/drawer/modal visibility and toast state
  data/
    products.js     Centralized menu/product data (edit here to update the menu)
    gallery.js      Gallery image and caption data
    reviews.js       Sample/demo testimonial data
  utils/
    format.js        Currency formatting helper
  styles/
    globals.css      Design tokens and all component styling
  App.jsx
  main.jsx
```

## Updating the Menu

All product information — names, prices, images, descriptions, ingredients, allergens, dietary
notes, availability, sizes, and customization options — lives in `src/data/products.js`. Edit that
file to add, remove, or update menu items; every section of the site (popular picks, full menu,
The Pentagon Five, product modal) reads from this single source.

## Notes

- This is a front-end-only prototype. Checkout and order placement simulate the flow but do not
  process real payments or connect to a backend. The data shapes used (customer info, order type,
  payment method, order summary) are structured so a real payment gateway and order-management
  backend can be connected later.
- Sample gallery photography and customer reviews are placeholders and are clearly labeled as demo
  content — replace with verified café photography and real reviews before launch.
- Icons are sourced from [Lucide](https://lucide.dev/icons/) via the `lucide-react` package.
