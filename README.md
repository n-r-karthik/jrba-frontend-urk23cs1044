# Thendral Organics – Shop (JRBA Front-end Developer)

A mobile-first product page for **Thendral Organics**, a small organic food shop in Coimbatore. Customers can browse products, search by name, filter by category and add items to a cart. Built with plain HTML, CSS and JavaScript (no framework).

- **Student:** N R Karthik
- **Register number:** URK23CS1044
- **Live site:** https://YOUR-GITHUB-USERNAME.github.io/jrba-frontend-URK23CS1044/
- **Repository:** https://github.com/YOUR-GITHUB-USERNAME/jrba-frontend-URK23CS1044

## Features
- Semantic layout (header, nav, main, section, article, footer) with a responsive CSS Grid: 1 / 2 / 4 columns at 360 / 600 / 1024 px
- Products loaded from `data/products.json` with `fetch` and `async/await`, with loading, error and "no match" messages
- Case-insensitive search that works together with the category buttons
- Prices in Indian format (₹120.00); out-of-stock products show a text label and a disabled button
- Accessible: labelled search box, `aria-pressed` on category buttons, `aria-live` result count, visible keyboard focus
- Cart in `js/cart.js` – 6 bugs fixed (see [BUGS.md](BUGS.md))

## Files
| Path | Purpose |
|------|---------|
| `index.html` | Product page |
| `css/style.css` | All styles |
| `js/app.js` | Loading products, search and filter |
| `js/cart.js` | Shopping cart (debugged) |
| `data/products.json` | Product data |
| `BUGS.md` | Cart bugs fixed |

## How to run
1. Clone the repository: `git clone https://github.com/YOUR-GITHUB-USERNAME/jrba-frontend-URK23CS1044.git`
2. Open the folder in VS Code.
3. Right-click `index.html` → **Open with Live Server** (`fetch` does not work from a `file://` address).
4. Or open the live site link above.

## AI use
AI-assisted code blocks are marked with `// AI-assisted (Claude), checked by me` and listed in my AI_Log.
