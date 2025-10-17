/*Inside src/utils/taxCalculator.ts, create a utility module to handle tax calculations.
Add a function calculateTax() that accepts a Product object and returns the price including tax.*/

import Product from "../models/Product.ts";



export function calculateTax(product:Product){
  

    const finalPrice=product.getPriceWithTax();
    console.log(`Final price of ${product.name} with Tax is $${finalPrice}`);
    return finalPrice;
}
