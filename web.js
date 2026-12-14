

const products = {

    dogs: [
        {
            name: "Dog Collar",
            price: 250,
            image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400"
        },
        {
            name: "Dog Leash",
            price: 300,
            image: "https://images.unsplash.com/photo-1601758123927-1968d7b0a9c5?w=400"
        },
        {
            name: "Dog Bed",
            price: 800,
            image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=400"
        },
        {
            name: "Dog Toy",
            price: 200,
            image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=400"
        },
        {
            name: "Dog Bowl",
            price: 150,
            image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400"
        }
    ],

    cats: [
        {
            name: "Cat Collar",
            price: 180,
            image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400"
        },
        {
            name: "Cat Bed",
            price: 600,
            image: "https://images.unsplash.com/photo-1511044568932-338cba0ad803?w=400"
        },
        {
            name: "Cat Toy",
            price: 120,
            image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400"
        },
        {
            name: "Cat Scratcher",
            price: 450,
            image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400"
        },
        {
            name: "Cat Bowl",
            price: 150,
            image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=400"
        }
    ],

    birds: [
        {
            name: "Bird Cage",
            price: 1200,
            image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400"
        },
        {
            name: "Bird Feeder",
            price: 350,
            image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=400"
        },
        {
            name: "Bird Swing",
            price: 250,
            image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=400"
        },
        {
            name: "Bird Water Bowl",
            price: 150,
            image: "https://images.unsplash.com/photo-1555169062-013468b47731?w=400"
        },
        {
            name: "Bird Toy",
            price: 200,
            image: "https://images.unsplash.com/photo-1522858547137-f1dcec554f55?w=400"
        }
    ],

    food: [
        {
            name: "Dog Food",
            price: 500,
            image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400"
        },
        {
            name: "Cat Food",
            price: 400,
            image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400"
        },
        {
            name: "Bird Seeds",
            price: 180,
            image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=400"
        },
        {
            name: "Dog Biscuits",
            price: 250,
            image: "https://images.unsplash.com/photo-1601758123927-1968d7b0a9c5?w=400"
        },
        {
            name: "Fish Food",
            price: 150,
            image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=400"
        }
    ]
};

let cart = [];

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";
}

function displayProducts() {

    for (let category in products) {

        let container = document.getElementById(category + "Products");

        products[category].forEach((product, index) => {

            let card = document.createElement("div");
            card.className = "product";

            let image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name;

            let name = document.createElement("h3");
            name.textContent = product.name;

            let price = document.createElement("p");
            price.textContent = "Price: ₹" + product.price;

            let button = document.createElement("button");
            button.textContent = "Add to Cart";

            button.onclick = function() {
                addToCart(category, index);
            };

            card.append(image, name, price, button);
            container.appendChild(card);
        });
    }
}

function addToCart(category, index) {

    let product = products[category][index];

    cart.push(product);

    updateCart();

    alert(product.name + " added to cart!");
}

function updateCart() {

    let container = document.getElementById("cartItems");

    container.innerHTML = "";

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        let item = document.createElement("div");
        item.className = "cart-item";

        let name = document.createElement("span");
        name.textContent = product.name + " - ₹" + product.price + " ";

        let remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.onclick = function() {
            cart.splice(index, 1);
            updateCart();
        };

        item.append(name, remove);

        container.appendChild(item);
    });

    document.getElementById("total").textContent = total;
}

function clearCart() {

    cart = [];

    updateCart();
}

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    showPage("address");
}

document.getElementById("addressForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Delivery Address Submitted Successfully!");

    cart = [];
    updateCart();

    this.reset();

    showPage("success");
});




