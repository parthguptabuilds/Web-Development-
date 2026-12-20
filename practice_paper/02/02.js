let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 }
];
function sum() {
    let total = 0;
    for (let product of products) {
        total += product.price;
    }
    console.log(total);
}

sum();
//////////
let result = products.filter(function (product) {
    return product.price > 1000
})

console.log(result)

//////
let list = document.getElementById("productlist");

for (let product of products) {
    let item = document.createElement("li");

    item.textContent =
        product.name + " - ₹" + product.price;

    list.appendChild(item);
}



