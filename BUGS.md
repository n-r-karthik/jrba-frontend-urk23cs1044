# BUGS.md – Cart bugs fixed (Task 4)

Starter file committed first as **"Add starter cart.js (with bugs)"**. Each bug was fixed in its own `Fix:` commit.

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|----------|--------------------|-------------------|-----|----------------|
| 1 | addToCart | Adding a second, different product does not add a new line – the first cart line gets the new product's id | `item.id = product.id` assigns instead of comparing, so `find()` always returns the first item | Changed `=` to `===` | Logged `cart` in the Console after adding Foxtail Millet then Groundnut Oil – both lines showed id `P04` |
| 2 | addToCart | Adding the same product twice still shows qty 1, so the total is too low | `existing.qty + 1;` calculates a value but never stores it | Changed to `existing.qty += 1;` | Added Foxtail Millet twice and ran `cart` in the Console – qty stayed 1 |
| 3 | getCartTotal | Red error `TypeError: Cannot read properties of undefined (reading 'price')` on the first Add to cart; header does not update | Loop uses `i <= cart.length`, so it reads one index past the end | Changed the condition to `i < cart.length` | Console error pointed to the `total +=` line; a breakpoint showed `i` equal to `cart.length` |
| 4 | renderCart | "Cart: 3 items" after adding 4 items (Foxtail twice) | `cart-count` shows `cart.length` (number of different products), not total quantity | Added the `qty` of every line and showed that sum | Compared the header with the expected "4 items" from the check-yourself table |
| 5 | removeFromCart | `removeFromCart("P04")` removes Groundnut Oil **and every item after it** | `cart.splice(index)` with no count deletes everything from `index` to the end | Changed to `cart.splice(index, 1)` | Logged `cart` before and after the call – Turmeric Powder also disappeared |
| 6 | removeFromCart | Header does not change after removing; `removeFromCart("P99")` deletes the last item even though P99 is not in the cart | `findIndex` returns `-1` for a missing id and `splice(-1, 1)` removes the last item; the function also never called `renderCart()` | Return early when `index === -1`, and call `renderCart()` after removing | Ran the check-yourself steps in the Console – header stayed at 4 items, and P99 removed Turmeric |

**Check-yourself result after all fixes:** Foxtail ×2, Groundnut Oil, Turmeric → `Cart: 4 items | ₹650.00`; `removeFromCart("P04")` → `Cart: 3 items | ₹330.00`; `removeFromCart("P99")` → no change. No red errors in the Console.
