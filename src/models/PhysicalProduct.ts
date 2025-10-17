/*create a PhysicalProduct class that extends Product.
Add a weight property (number) for physical products.
Override the getPriceWithTax() method to calculate a final price that includes a 10% tax rate.
Use a getter method to return the formatted weight in kilograms (e.g. “2.5 kg”).*/

import Product from "./Product";

export default class PhysicalProduct extends Product{
    
    public weight: number;

    constructor(sku:string, name: string, price: number, weight:number) {
    super(sku,name,price);
    this.weight=weight;
    
}


//return price with updated tax rate
getPriceWithTax(){
     return this.price*(1+0.1);
}
public get weightInKilos():number{
    return this.weight/2.205;
}
}
