/* =========================================================
   THE LOCALS
   RESTAURANT ORDERING SYSTEM
========================================================= */


/* =========================================================
   HERO MENU SHOWCASE
   CHANGE ONLY THE FILE NAMES / NAMES / PRICES BELOW
========================================================= */

const showcaseItems = [
    {
        name: "Classic Chicken Burger",
        price: "₹420",
        image: "Burger.png"
    },
    {
        name: "Local's Pasta",
        price: "₹450",
        image: "pasta.png"
    },
    {
        name: "Smoky BBQ Chicken",
        price: "₹520",
        image: "bbq-chicken.png"
    },
    {
        name: "Truffle Fries",
        price: "₹280",
        image: "Fries.png"
    },
    {
        name: "Lotus Cheesecake",
        price: "₹320",
        image: "cheesecake.png"
    },
    {
        name: "Classic Lemonade",
        price: "₹160",
        image: "lemonade.png"
    }
];


/* =========================================================
   CREATE HERO SHOWCASE
========================================================= */

function renderShowcase() {

    const track = document.getElementById("showcaseTrack");

    if (!track) {
        return;
    }

    function createCards(items) {

        return items.map(item => `

            <article
                class="showcase-card"
                data-menu-name="${item.name}"
            >

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.style.opacity='0.2';"
                >

                <div class="showcase-info">

                    <small>Featured</small>

                    <h3>
                        ${item.name}
                    </h3>

                    <span>
                        ${item.price}
                    </span>

                </div>

            </article>

        `).join("");

    }


    track.innerHTML =
        createCards(showcaseItems) +
        createCards(showcaseItems);


    track.querySelectorAll(".showcase-card").forEach(card => {

        card.addEventListener("click", () => {

            const menuName =
                card.dataset.menuName;


            const menuItem =
                Array.from(
                    document.querySelectorAll(".menu-item")
                ).find(item =>
                    item.dataset.name === menuName
                );


            if (!menuItem) {

                console.warn(
                    `No menu item found for "${menuName}"`
                );

                return;
            }


            menuItem.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });


            menuItem.classList.add(
                "showcase-highlight"
            );


            setTimeout(() => {

                menuItem.classList.remove(
                    "showcase-highlight"
                );

            }, 1500);

        });

    });

}


/* Run slideshow */

renderShowcase();


/* =========================================================
   VARIABLES
========================================================= */

let cart =
    JSON.parse(
        localStorage.getItem("theLocalsCart")
    ) || [];

let orderType = "delivery";

const DELIVERY_FEE = 50;


/* =========================================================
   DOM ELEMENTS
========================================================= */

const cartDrawer =
    document.getElementById("cartDrawer");

const cartOverlay =
    document.getElementById("cartOverlay");

const cartItemsContainer =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartSubtotal =
    document.getElementById("cartSubtotal");

const cartDelivery =
    document.getElementById("cartDelivery");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutButton =
    document.getElementById("checkoutButton");

const checkoutOverlay =
    document.getElementById("checkoutOverlay");

const checkoutForm =
    document.getElementById("checkoutForm");

const deliveryFields =
    document.getElementById("deliveryFields");

const checkoutSubtotal =
    document.getElementById("checkoutSubtotal");

const checkoutDelivery =
    document.getElementById("checkoutDelivery");

const checkoutTotal =
    document.getElementById("checkoutTotal");

const successOverlay =
    document.getElementById("successOverlay");

const orderNumber =
    document.getElementById("orderNumber");


/* =========================================================
   MUSIC CONTROLS
========================================================= */

const restaurantMusic =
    document.getElementById("restaurantMusic");

const musicToggle =
    document.getElementById("musicToggle");

const musicMenu =
    document.getElementById("musicMenu");

const musicPlay =
    document.getElementById("musicPlay");

const musicMute =
    document.getElementById("musicMute");

const musicVolume =
    document.getElementById("musicVolume");

const musicVolumeValue =
    document.getElementById("musicVolumeValue");


let musicStarted = false;
let musicMuted = false;


/* =========================================================
   INITIAL MUSIC SETTINGS
========================================================= */

if (restaurantMusic) {

    restaurantMusic.volume =
        musicVolume
            ? Number(musicVolume.value)
            : 0.12;

}


/* =========================================================
   START MUSIC
   BROWSERS REQUIRE USER INTERACTION
========================================================= */

function startMusic() {

    if (!restaurantMusic) {
        return;
    }

    if (musicMuted) {
        return;
    }

    if (musicStarted) {
        return;
    }


    restaurantMusic.play()
        .then(() => {

            musicStarted = true;

            if (musicPlay) {
                musicPlay.textContent =
                    "❚❚ Pause Music";
            }

        })
        .catch(error => {

            console.log(
                "Music could not start yet:",
                error
            );

        });

}


/* =========================================================
   START MUSIC ON FIRST USER INTERACTION
========================================================= */

document.addEventListener(
    "pointerdown",
    startMusic,
    {
        passive: true
    }
);

document.addEventListener(
    "keydown",
    startMusic
);


/* =========================================================
   MUSIC BUTTON
========================================================= */

if (musicToggle) {

    musicToggle.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            const isOpen =
                musicMenu.classList.contains("active");


            musicMenu.classList.toggle(
                "active"
            );


            musicToggle.setAttribute(
                "aria-expanded",
                String(!isOpen)
            );

        }
    );

}


/* =========================================================
   PLAY / PAUSE MUSIC
========================================================= */

if (musicPlay) {

    musicPlay.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            if (!restaurantMusic) {
                return;
            }


            if (
                restaurantMusic.paused
            ) {

                musicMuted = false;

                restaurantMusic.play()
                    .then(() => {

                        musicStarted = true;

                        musicPlay.textContent =
                            "❚❚ Pause Music";

                    })
                    .catch(error => {

                        console.log(
                            "Music could not play:",
                            error
                        );

                    });

            } else {

                restaurantMusic.pause();

                musicPlay.textContent =
                    "▶ Play Music";

            }

        }
    );

}


/* =========================================================
   VOLUME CONTROL
========================================================= */

if (musicVolume) {

    musicVolume.addEventListener(
        "input",
        () => {

            const volume =
                Number(musicVolume.value);


            if (restaurantMusic) {

                restaurantMusic.volume =
                    volume;

            }


            if (musicVolumeValue) {

                musicVolumeValue.textContent =
                    `${Math.round(volume * 100)}%`;

            }


            if (volume > 0) {

                musicMuted = false;

            }

        }
    );

}


/* =========================================================
   TURN OFF MUSIC
========================================================= */

if (musicMute) {

    musicMute.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            if (!restaurantMusic) {
                return;
            }


            restaurantMusic.pause();

            musicMuted = true;

            musicStarted = false;


            if (musicPlay) {

                musicPlay.textContent =
                    "▶ Play Music";

            }

        }
    );

}


/* =========================================================
   CLOSE MUSIC MENU WHEN CLICKING OUTSIDE
========================================================= */

document.addEventListener(
    "click",
    event => {

        if (
            musicMenu &&
            musicToggle &&
            !musicMenu.contains(event.target) &&
            !musicToggle.contains(event.target)
        ) {

            musicMenu.classList.remove(
                "active"
            );

            musicToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);


/* =========================================================
   MOBILE NAVIGATION
========================================================= */

function toggleMenu() {

    const navLinks =
        document.getElementById("navLinks");

    navLinks.classList.toggle(
        "active"
    );

}


/* Close mobile menu after clicking a link */

document
    .querySelectorAll(".nav-links a")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                document
                    .getElementById("navLinks")
                    .classList.remove(
                        "active"
                    );

            }
        );

    });


/* =========================================================
   ADD TO CART
========================================================= */

document
    .querySelectorAll(".add-to-cart")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const menuItem =
                    button.closest(
                        ".menu-item"
                    );

                const name =
                    menuItem.dataset.name;

                const price =
                    Number(
                        menuItem.dataset.price
                    );


                const existingItem =
                    cart.find(
                        item =>
                            item.name === name
                    );


                if (existingItem) {

                    existingItem.quantity += 1;

                } else {

                    cart.push({

                        name: name,

                        price: price,

                        quantity: 1

                    });

                }


                saveCart();

                updateCart();


                const originalText =
                    button.textContent;

                button.textContent =
                    "Added ✓";

                button.classList.add(
                    "added"
                );


                setTimeout(
                    () => {

                        button.textContent =
                            originalText;

                        button.classList.remove(
                            "added"
                        );

                    },
                    900
                );


                openCart();

            }
        );

    });


/* =========================================================
   SAVE CART
========================================================= */

function saveCart() {

    localStorage.setItem(
        "theLocalsCart",
        JSON.stringify(cart)
    );

}


/* =========================================================
   UPDATE CART
========================================================= */

function updateCart() {

    renderCart();

    updateCartCount();

    updateTotals();

}


/* =========================================================
   CART COUNT
========================================================= */

function updateCartCount() {

    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent =
        totalItems;

}


/* =========================================================
   RENDER CART
========================================================= */

function renderCart() {

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `

            <div class="empty-cart">

                <div class="empty-cart-icon">
                    🛒
                </div>

                <h3>
                    Your cart is empty
                </h3>

                <p>
                    Add something delicious from the menu.
                </p>

            </div>

        `;

        return;

    }


    cartItemsContainer.innerHTML = "";


    cart.forEach(
        (item, index) => {

            const cartItem =
                document.createElement(
                    "div"
                );

            cartItem.className =
                "cart-item";


            cartItem.innerHTML = `

                <div>

                    <div class="cart-item-name">
                        ${item.name}
                    </div>

                    <div class="cart-item-price">
                        ₹${item.price} each
                    </div>

                    <div class="quantity-controls">

                        <button
                            onclick="decreaseQuantity(${index})"
                            aria-label="Decrease quantity">
                            −
                        </button>

                        <span class="quantity-number">
                            ${item.quantity}
                        </span>

                        <button
                            onclick="increaseQuantity(${index})"
                            aria-label="Increase quantity">
                            +
                        </button>

                    </div>

                </div>


                <div>

                    <div class="cart-item-price">
                        ₹${item.price * item.quantity}
                    </div>

                    <button
                        class="remove-item"
                        onclick="removeItem(${index})">

                        Remove

                    </button>

                </div>

            `;


            cartItemsContainer.appendChild(
                cartItem
            );

        }
    );

}


/* =========================================================
   INCREASE QUANTITY
========================================================= */

function increaseQuantity(index) {

    cart[index].quantity += 1;

    saveCart();

    updateCart();

}


/* =========================================================
   DECREASE QUANTITY
========================================================= */

function decreaseQuantity(index) {

    if (
        cart[index].quantity > 1
    ) {

        cart[index].quantity -= 1;

    } else {

        cart.splice(index, 1);

    }


    saveCart();

    updateCart();

}


/* =========================================================
   REMOVE ITEM
========================================================= */

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    updateCart();

}


/* =========================================================
   CALCULATE SUBTOTAL
========================================================= */

function calculateSubtotal() {

    return cart.reduce(

        (total, item) =>
            total +
            (
                item.price *
                item.quantity
            ),

        0

    );

}


/* =========================================================
   CALCULATE DELIVERY
========================================================= */

function calculateDelivery() {

    if (cart.length === 0) {

        return 0;

    }


    if (
        orderType === "pickup"
    ) {

        return 0;

    }


    return DELIVERY_FEE;

}


/* =========================================================
   UPDATE TOTALS
========================================================= */

function updateTotals() {

    const subtotal =
        calculateSubtotal();

    const delivery =
        calculateDelivery();

    const total =
        subtotal + delivery;


    cartSubtotal.textContent =
        `₹${subtotal}`;

    cartDelivery.textContent =
        `₹${delivery}`;

    cartTotal.textContent =
        `₹${total}`;


    checkoutSubtotal.textContent =
        `₹${subtotal}`;

    checkoutDelivery.textContent =
        `₹${delivery}`;

    checkoutTotal.textContent =
        `₹${total}`;


    checkoutButton.disabled =
        cart.length === 0;

}


/* =========================================================
   OPEN CART
========================================================= */

function openCart() {

    cartDrawer.classList.add(
        "active"
    );

    cartOverlay.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE CART
========================================================= */

function closeCart() {

    cartDrawer.classList.remove(
        "active"
    );

    cartOverlay.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}


/* =========================================================
   OPEN CHECKOUT
========================================================= */

function openCheckout() {

    if (cart.length === 0) {

        return;

    }


    closeCart();


    checkoutOverlay.classList.add(
        "active"
    );


    document.body.style.overflow =
        "hidden";


    updateTotals();

}


/* =========================================================
   CLOSE CHECKOUT
========================================================= */

function closeCheckout() {

    checkoutOverlay.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}


/* =========================================================
   ORDER TYPE
========================================================= */

document
    .querySelectorAll(
        ".order-type-button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".order-type-button"
                    )
                    .forEach(item => {

                        item.classList.remove(
                            "active"
                        );

                    });


                button.classList.add(
                    "active"
                );


                orderType =
                    button.dataset.type;


                if (
                    orderType ===
                    "delivery"
                ) {

                    deliveryFields.style.display =
                        "block";


                    document
                        .getElementById(
                            "address"
                        )
                        .required = true;

                    document
                        .getElementById(
                            "street"
                        )
                        .required = true;

                    document
                        .getElementById(
                            "city"
                        )
                        .required = true;

                    document
                        .getElementById(
                            "pincode"
                        )
                        .required = true;

                } else {

                    deliveryFields.style.display =
                        "none";


                    document
                        .getElementById(
                            "address"
                        )
                        .required = false;

                    document
                        .getElementById(
                            "street"
                        )
                        .required = false;

                    document
                        .getElementById(
                            "city"
                        )
                        .required = false;

                    document
                        .getElementById(
                            "pincode"
                        )
                        .required = false;

                }


                updateTotals();

            }
        );

    });


/* =========================================================
   CHECKOUT FORM
========================================================= */

checkoutForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        if (cart.length === 0) {

            return;

        }


        const formData =
            new FormData(
                checkoutForm
            );


        const customer = {

            name:
                formData.get(
                    "customerName"
                ),

            phone:
                formData.get(
                    "customerPhone"
                ),

            address:
                formData.get(
                    "address"
                ),

            street:
                formData.get(
                    "street"
                ),

            city:
                formData.get(
                    "city"
                ),

            pincode:
                formData.get(
                    "pincode"
                ),

            instructions:
                formData.get(
                    "instructions"
                ),

            orderType:
                orderType

        };


        const order = {

            orderId:
                generateOrderNumber(),

            customer:
                customer,

            items:
                cart,

            subtotal:
                calculateSubtotal(),

            delivery:
                calculateDelivery(),

            total:
                calculateSubtotal() +
                calculateDelivery(),

            createdAt:
                new Date().toISOString()

        };


        console.log(
            "THE LOCALS ORDER:",
            order
        );


        showSuccess(
            order.orderId
        );


        cart = [];

        saveCart();

        updateCart();


        checkoutForm.reset();


        orderType =
            "delivery";


        document
            .querySelectorAll(
                ".order-type-button"
            )
            .forEach(button => {

                button.classList.remove(
                    "active"
                );

            });


        document
            .querySelector(
                '.order-type-button[data-type="delivery"]'
            )
            .classList.add(
                "active"
            );


        deliveryFields.style.display =
            "block";

    }
);


/* =========================================================
   GENERATE ORDER NUMBER
========================================================= */

function generateOrderNumber() {

    const number =
        Math.floor(
            1000 +
            Math.random() * 9000
        );


    return number.toString();

}


/* =========================================================
   SUCCESS SCREEN
========================================================= */

function showSuccess(id) {

    orderNumber.textContent =
        id;

    closeCheckout();

    successOverlay.classList.add(
        "active"
    );

    document.body.style.overflow =
        "hidden";

}


/* =========================================================
   CLOSE SUCCESS
========================================================= */

function closeSuccess() {

    successOverlay.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "";

}


/* =========================================================
   ESC KEY
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeCart();

            closeCheckout();

            closeSuccess();

        }

    }
);


/* =========================================================
   INITIAL LOAD
========================================================= */

updateCart();
