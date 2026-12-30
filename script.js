
// Shopping Bag
let bag = [];

function addToBag(productName) {
    bag.push(productName);

    alert(productName + " added to your bag!");

    console.log("Shopping Bag:", bag);
}

// View Shopping Bag
function showBag() {
    if (bag.length === 0) {
        alert("Your shopping bag is empty!");
    } else {
        alert("Your Shopping Bag:\n\n" + bag.join("\n"));
    }
}

// Product Filter
function filterProducts(category) {
    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {
        if (category === "all" || product.dataset.category === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
}

// Mobile Menu
function toggleMenu() {
    let menu = document.querySelector(".nav-links");

    menu.classList.toggle("active");
}

// Newsletter
function subscribe(event) {
    event.preventDefault();

    let email = document.getElementById("email").value;

    alert("Thank you for subscribing, " + email + "!");

    document.getElementById("email").value = "";
}

