/*Inside src/models/Product.ts, create a Product base class with the following:
Properties: sku (string), name (string), price (number).
Methods:
displayDetails() - a method that returns a formatted string with the product’s details.
getPriceWithTax() - a method that calculates the final price of the product with tax.*/

export default class Product {
  //public  taxRate = 0.8;
  sku: string;
  name:string; 
  price:number;
  

constructor(sku:string, name: string, price: number) {
this.sku = sku;
this.name=name;
this.price = price;
}

displayDetails(): string {
  console.log(`Product Id: ${this.sku} | Product name: ${this.name} | Product price: $${this.price}`)
  return `${this.sku} ${this.name} Costs $${this.price}.`;
}

getPriceWithTax(){
  
  return this.price+(this.price*8/100);
}
}

