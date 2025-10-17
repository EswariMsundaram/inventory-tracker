/*Inside src/main.ts, import the PhysicalProduct and DigitalProduct classes, and create instances of both.
Use a loop to display the details of each product, calculate prices with tax, and display the final prices.
Hint: Utilize polymorphism to your advantage here.*/

import PhysicalProduct from "./models/PhysicalProduct.ts";
import DigitalProduct from "./models/DigitalProduct";
import Product from "./models/Product.ts";
import  {calculateTax} from "./utils/taxCalculator.ts";




const product1=new Product( "ABC",  "Keyboard",100);
const physical=new PhysicalProduct("cde","Monitor",300,25);
const digital=new DigitalProduct("qrs","e-book",25,500);

const products: Product[]=[product1,physical,digital];

for(const product of products){
    if(product){
            product.displayDetails();
            calculateTax(product);
        if(product instanceof PhysicalProduct){
            console.log(`The product weight is: ${product.weightInKilos} kg`);
        }else if(product instanceof DigitalProduct){
            console.log(`The file size is: ${product.fileSizeInMegabytes} MB`);
        }
        
    }
}
