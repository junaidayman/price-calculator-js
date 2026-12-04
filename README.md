# Price and Discount Calculator

## Project Overview

The Price and Discount Calculator is a simple JavaScript-based project that calculates the final product price by applying a discount and tax. It also checks free shipping eligibility and displays the current stock availability of a product.

This project was developed as part of a JavaScript assignment to practise functions, variables, conditional statements, and basic calculations.

## Features

- Stores product details such as name, base price, discount, tax rate, and stock status.
- Calculates the discounted price based on the given discount percentage.
- Calculates the applicable tax amount.
- Determines the final product price after discount and tax.
- Checks whether the product qualifies for free shipping.
- Displays the product stock availability.
- Prints a complete price summary in the browser console.

## Technologies Used

- HTML5
- JavaScript (ES6)
- Google Chrome Developer Tools

## Project Structure

```text
price-calculator-js/
│
├── index.html
├── price-calculator.js
└── README.md
```

## JavaScript Functions

The project uses the following functions to handle the price calculations and product information.

| Function | Description |
|---|---|
| `calculateDiscountedPrice(price, discount)` | Calculates the product price after applying the discount. |
| `calculateTax(price, taxRate)` | Calculates the tax amount based on the given percentage. |
| `calculateFinalPrice(price, discount, taxRate)` | Returns the final price after discount and tax. |
| `isFreeShipping(finalPrice)` | Checks free shipping eligibility. |
| `getStockMessage(status)` | Returns the product availability message based on stock status. |

## Calculation Rules

1. **Discounted Price:** Base price minus the discount amount.
2. **Tax Amount:** Calculated on the discounted price.
3. **Final Price:** Discounted price plus tax amount.
4. **Shipping:** Free shipping for orders of Rs.500 or above; otherwise, Rs.49 shipping charges.
5. **Stock Status:** Displays In Stock, Limited Stock, or Out of Stock based on the product status.

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open the `index.html` file in your browser.
4. Open Chrome Developer Tools by pressing `F12`.
5. Navigate to the **Console** tab to view the calculated price summary.

## Sample Output

```text
========== PRODUCT PRICE SUMMARY ==========
Product Name       : Wireless Headphones
Base Price         : Rs.1200
Discount           : 20%
Discounted Price   : Rs.960.00
Tax Rate           : 18%
Tax Amount         : Rs.172.80
Final Price        : Rs.1132.80
Shipping           : Free Shipping
Stock Status       : In Stock
============================================
```

## Learning Outcomes

Through this assignment, I practiced:

- Declaring and working with JavaScript variables.
- Creating reusable functions with parameters and return values.
- Performing mathematical calculations using JavaScript.
- Implementing conditional logic using `if/else` statements.
- Calling functions and displaying results using `console.log()`.

## Author

Developed as part of a JavaScript learning assignment.