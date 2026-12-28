
/* ==========================================
   CAMPUS CANTEEN ORDERING SYSTEM
   ========================================== */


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

    // Global Scope
    console.log("Global:", canteenName);

    // Function Scope
    function bill() {
        let total = 500;
        console.log("Function Scope:", total);
    }

    bill();

    // Block Scope
    if (true) {
        let discount = 50;
        console.log("Block Scope:", discount);
    }

    // Lexical Scope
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


// Function Declaration

function functionDeclaration() {

    function calculateTotal(price, quantity) {
        return price * quantity;
    }

    console.log(calculateTotal(100, 2));

}



// Function Expression

function functionExpression() {

    const calculateGST = function(amount) {
        return amount * 0.05;
    };

    console.log(calculateGST(500));

}



// Arrow Function

function arrowFunction() {

    const calculateDiscount = amount => amount * 0.10;

    console.log(calculateDiscount(500));

}



// Anonymous Function

function anonymousFunction() {

    document.getElementById("triggerResult").innerText =
        "Anonymous function executed!";

}



// IIFE

function runIIFE() {

    (function() {

        console.log("Canteen Application Initialized");

    })();

}



// MODULE 3: EVENTS


// Mouse Events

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



// Keyboard Events

document.addEventListener("keydown", function(event) {

    document.getElementById("keyResult").innerText =
        "Key pressed: " + event.key;

});



// Input Event

document.getElementById("search")
.addEventListener("input", function() {

    document.getElementById("searchResult").innerText =
        "You typed: " + this.value;

});



// Focus and Blur Events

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


// Inline Event

function inlineEvent() {

    alert("Inline Event Executed");

}



// DOM Event Property

document.getElementById("domBtn").onclick = function() {

    console.log("DOM Event Property Executed");

};



// Add Event Listener

function showMessage() {

    document.getElementById("triggerResult").innerText =
        "Event Listener Working";

}


const listenerBtn = document.getElementById("listenerBtn");

listenerBtn.addEventListener("click", showMessage);



// Remove Event Listener

document.getElementById("removeBtn").onclick = function() {

    listenerBtn.removeEventListener("click", showMessage);

    alert("Event Listener Removed");

};



// Programmatically Trigger Click

document.getElementById("autoBtn").onclick = function() {

    document.querySelector(".addBtn").click();

};



// Custom Event

document.getElementById("customBtn").onclick = function() {

    const myEvent = new CustomEvent("cartUpdated");

    document.dispatchEvent(myEvent);

};


document.addEventListener("cartUpdated", function() {

    document.getElementById("triggerResult").innerText =
        "Custom Event: Cart Updated";

});



// MODULE 5: POPUP BOXES


// Alert Box

function showAlert() {

    alert("Welcome to Campus Canteen!");

}



// Confirm Box

function showConfirm() {

    let result = confirm("Do you want to place the order?");

    if (result) {

        alert("Order Confirmed");

    } else {

        alert("Order Cancelled");

    }

}



// Prompt Box

function showPrompt() {

    let name = prompt("Enter your name:");

    if (name !== null) {

        document.getElementById("popupResult").innerText =
            "Welcome " + name;

    }

}



// MODULE 6: SHOPPING CART


// Add Items to Cart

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



// Display Cart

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

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </p>

        `;

    });


    document.getElementById("cart").innerHTML = cartHTML;

    calculateBill(total);

}



// Change Quantity

function changeQuantity(index, value) {

    cart[index].quantity += value;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    displayCart();

}



// Remove Item

function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}



// Calculate Bill

function calculateBill(total) {

    // Function Expression

    const calculateGST = function(amount) {

        return amount * gstRate / 100;

    };


    // Arrow Function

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



// ==========================================
// LIBRARY 1: TYPEWRITER.JS
// Animated Welcome Messages
// ==========================================

if (typeof Typewriter !== "undefined") {

    const typewriterElement =
        document.getElementById("typewriter-text");

    if (typewriterElement) {

        new Typewriter(typewriterElement, {

            loop: true,
            delay: 55,
            deleteSpeed: 30

        })

        .typeString("Order Your Favourite Food!")

        .pauseFor(1500)

        .deleteAll()

        .typeString("Fresh Food, Happy Campus!")

        .pauseFor(1500)

        .deleteAll()

        .typeString("Welcome to RGUKT Canteen!")

        .pauseFor(1500)

        .deleteAll()

        .start();

    }

} else {

    console.warn("Typewriter.js could not be loaded.");

}



// ==========================================
// LIBRARY 2: PARTICLES.JS
// Interactive Particle Background
// ==========================================

if (typeof particlesJS !== "undefined") {

    particlesJS("particles-js", {

        particles: {

            number: {

                value: 55,

                density: {

                    enable: true,

                    value_area: 800

                }

            },

            color: {

                value: "#ffffff"

            },

            shape: {

                type: "circle"

            },

            opacity: {

                value: 0.45,

                random: true

            },

            size: {

                value: 3,

                random: true

            },

            line_linked: {

                enable: true,

                distance: 140,

                color: "#d8f3dc",

                opacity: 0.25,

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

                    distance: 150,

                    line_linked: {

                        opacity: 0.6

                    }

                },

                push: {

                    particles_nb: 4

                }

            }

        },


        retina_detect: true

    });

} else {

    console.warn("Particles.js could not be loaded.");

}



// ==========================================
// LIBRARY 3: VANILLA TILT.JS
// 3D Food Card Hover Effect
// ==========================================

if (typeof VanillaTilt !== "undefined") {

    VanillaTilt.init(

        document.querySelectorAll(".card[data-tilt]"),

        {

            max: 12,

            speed: 500,

            glare: true,

            "max-glare": 0.2,

            scale: 1.03

        }

    );

} else {

    console.warn("Vanilla Tilt.js could not be loaded.");

}



// ==========================================
// IIFE: INITIALIZE APPLICATION
// ==========================================

(function() {

    console.log("Campus Canteen Application Started");

})();
