
// MODULE 1: VARIABLES AND SCOPE

const canteenName = "Campus Canteen";
const gstRate = 5;

let cart = [];

var foodName = "Biryani";

function exploreVariables() {

    console.log("var:", foodName);

    let price = 150;
    const quantity = 2;

    console.log("let:", price);
    console.log("const:", quantity);

    console.log("Global:", canteenName);

    function bill() {
        let total = 500;
        console.log("Function Scope:", total);
    }

    bill();

    if (true) {
        let discount = 50;
        console.log("Block Scope:", discount);
    }

    function outer() {
        let amount = 200;

        function inner() {
            console.log("Lexical Scope:", amount);
        }

        inner();
    }

    outer();
}


// MODULE 2: FUNCTIONS

function functionDeclaration() {

    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    console.log(calculateTotal(100, 2));
}


function functionExpression() {

    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    console.log(calculateGST(500));
}


function arrowFunction() {

    const calculateDiscount = amount => amount * 0.10;

    console.log(calculateDiscount(500));
}


function anonymousFunction() {

    document.getElementById("triggerResult").innerText =
        "Anonymous function executed!";

}


function runIIFE() {

    (function() {
        console.log("Canteen Application Initialized");
    })();

}


// MODULE 3: EVENTS

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("mouseover", function() {
    document.getElementById("mouseResult").innerText =
        "Mouse is over the button";
});

mouseBtn.addEventListener("mouseout", function() {
    document.getElementById("mouseResult").innerText =
        "Mouse left the button";
});

mouseBtn.addEventListener("click", function() {
    alert("Mouse button clicked");
});

mouseBtn.addEventListener("dblclick", function() {
    console.log("Double clicked");
});


document.addEventListener("keydown", function(event) {
    document.getElementById("keyResult").innerText =
        "Key pressed: " + event.key;
});


document.getElementById("search")
.addEventListener("input", function() {

    document.getElementById("searchResult").innerText =
        "You typed: " + this.value;

});


const customer = document.getElementById("customer");

customer.addEventListener("focus", function() {
    this.style.backgroundColor = "lightyellow";
});

customer.addEventListener("blur", function() {
    this.style.backgroundColor = "white";

    document.getElementById("formResult").innerText =
        "Input completed";
});


// MODULE 4: EVENT TRIGGERS

function inlineEvent() {
    alert("Inline Event Executed");
}


document.getElementById("domBtn").onclick = function() {
    console.log("DOM Event Property Executed");
};


function showMessage() {
    document.getElementById("triggerResult").innerText =
        "Event Listener Working";
}

const listenerBtn = document.getElementById("listenerBtn");

listenerBtn.addEventListener("click", showMessage);


document.getElementById("removeBtn").onclick = function() {

    listenerBtn.removeEventListener("click", showMessage);

    alert("Event Listener Removed");

};


document.getElementById("autoBtn").onclick = function() {

    document.querySelector(".addBtn").click();

};


document.getElementById("customBtn").onclick = function() {

    const myEvent = new CustomEvent("cartUpdated");

    document.dispatchEvent(myEvent);

};


document.addEventListener("cartUpdated", function() {

    document.getElementById("triggerResult").innerText =
        "Custom Event: Cart Updated";

});


// MODULE 5: POPUP BOXES

function showAlert() {

    alert("Welcome to Campus Canteen!");

}


function showConfirm() {

    let result = confirm("Do you want to place the order?");

    if (result) {
        alert("Order Confirmed");
    } else {
        alert("Order Cancelled");
    }

}


function showPrompt() {

    let name = prompt("Enter your name:");

    if (name !== null) {

        document.getElementById("popupResult").innerText =
            "Welcome " + name;

    }

}


// MINI APPLICATION: SHOPPING CART

document.querySelectorAll(".addBtn").forEach(function(button) {

    button.addEventListener("click", function() {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);

        let item = cart.find(food => food.name === name);

        if (item) {
            item.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        displayCart();

    });

});


// Display cart
function displayCart() {

    let cartHTML = "";
    let total = 0;

    cart.forEach(function(item, index) {

        let subtotal = item.price * item.quantity;

        total += subtotal;

        cartHTML += `
            <p>
                ${item.name} -
                ₹${item.price} × ${item.quantity}
                = ₹${subtotal}

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;

    });

    document.getElementById("cart").innerHTML = cartHTML;

    calculateBill(total);

}


// Change quantity
function changeQuantity(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();

}


// Remove item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}


// Calculate bill
function calculateBill(total) {

    const calculateGST = function(amount) {
        return amount * gstRate / 100;
    };

    const calculateDiscount = amount => amount * 0.10;

    let gst = calculateGST(total);
    let discount = calculateDiscount(total);

    let finalAmount = total + gst - discount;

    document.getElementById("total").innerText =
        "Total: ₹" + total.toFixed(2);

    document.getElementById("gst").innerText =
        "GST: ₹" + gst.toFixed(2);

    document.getElementById("discount").innerText =
        "Discount: ₹" + discount.toFixed(2);

    document.getElementById("final").innerText =
        "Final Bill: ₹" + finalAmount.toFixed(2);

}


// Place Order
function placeOrder() {

    if (cart.length === 0) {
        alert("Please add food items first");
        return;
    }

    let confirmOrder = confirm("Do you want to place the order?");

    if (confirmOrder) {

        let name = prompt("Enter your name:");

        if (name === null || name.trim() === "") {
            alert("Please enter your name");
            return;
        }

        alert("Thank you " + name +
              "! Your order placed successfully.");

        cart = [];

        displayCart();

    } else {

        alert("Order Cancelled");

    }

}


// IIFE: Initialize application
(function() {

    console.log("Campus Canteen Application Started");

})();


// ========================================
// LIBRARY 1: TYPEWRITER.JS
// ========================================

const typewriter = new Typewriter(
    document.getElementById("typewriter"),
    {
        loop: true,
        delay: 60,
        deleteSpeed: 30
    }
);

typewriter
    .typeString("Welcome to Campus Canteen!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Order Your Favourite Food!")
    .pauseFor(1500)
    .deleteAll()
    .typeString("Fresh Food at Affordable Prices!")
    .pauseFor(1500)
    .deleteAll()
    .start();


// ========================================
// LIBRARY 2: PARTICLES.JS
// ========================================

particlesJS("particles-js", {

    particles: {

        number: {
            value: 50,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#228B22"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5,
            random: true
        },

        size: {
            value: 4,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#228B22",
            opacity: 0.3,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out"
        }

    },

    interactivity: {

        detect_on: "canvas",

        events: {

            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            },

            resize: true

        },

        modes: {

            grab: {
                distance: 140,
                line_linked: {
                    opacity: 0.8
                }
            },

            push: {
                particles_nb: 4
            }

        }

    },

    retina_detect: true

});


// ========================================
// LIBRARY 3: VANILLA TILT.JS
// ========================================

VanillaTilt.init(
    document.querySelectorAll(".card"),
    {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.3,
        scale: 1.05
    }
);
