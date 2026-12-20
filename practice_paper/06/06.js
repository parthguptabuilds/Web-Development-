let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 10000 }
];

let total = 0
for (let product of products) {

    total = total + product.price
}
console.log(total)

let result = products.filter(function (product) {
    return product.price > 1000
})

console.log(result)

let name = products.map(function(product){
    return product.name
})

console.log(name)