
// Constructor Function
function Product(id, title, price, category) {
    this.id = id;
    this.title = title;
    this.price = price;
    this.category = category;
}
// Products Array (DummyJSON style data)
const products = [
    new Product(1, "iPhone 9", 549, "smartphones"),
    new Product(2, "Samsung Galaxy S22", 799, "smartphones"),
    new Product(3, "MacBook Pro", 1749, "laptops"),
    new Product(4, "HP Pavilion", 999, "laptops"),
    new Product(5, "Infinix Hot 30", 199, "smartphones")
];
// Price Comparison



let lowestPriceProduct = products[0];
let highestPriceProduct = products[0];

for (let i = 1; i < products.length; i++) {

    if (products[i].price < lowestPriceProduct.price) {
        lowestPriceProduct = products[i];
    }

    if (products[i].price > highestPriceProduct.price) {
        highestPriceProduct = products[i];
    }
}


console.log("Lowest Price Product-0:", lowestPriceProduct);
console.log("Highest Price Product-1:", highestPriceProduct);




// Task-2

function product0(name,price1,category,brand){
    this.name = name;
    this.price1 =price1;
    this.category= category;
    this.brand =brand;

}
const productValu=[

    new product0("Fexo",3660,"Medecien","Squre"),
    new product0("Need",560,"Book","Rokomari"),
    new product0("HP Pavilion", 999,"Electronics", "laptops")


]

let lowerPriceProduct=productValu[0];
let hifhestPriceProduct=productValu[0];


for( let i=0;i<productValu.length;i++){
    if(productValu[i].price1 > hifhestPriceProduct.price1){
        hifhestPriceProduct= productValu[i];
    }
    if(productValu[i].price1 < lowerPriceProduct.price1){
        lowerPriceProduct = productValu[i];
    }
}


console.log("Highest Price Product-3:", hifhestPriceProduct);
console.log("Lowest Price Product-2:", lowerPriceProduct);