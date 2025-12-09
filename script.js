/* ============ DATA ============ */
const foodItems = [
  {
    id: 1,
    name: "Classic Burger",
    category: "non-veg",
    price: 8.99,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    description: "Juicy beef patty with cheddar and fresh lettuce.",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "veg",
    price: 12.5,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    description: "Classic tomato base with mozzarella and basil.",
  },
  {
    id: 3,
    name: "Caesar Salad",
    category: "veg",
    price: 7.99,
    image:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    description: "Fresh romaine lettuce, croutons and parmesan.",
  },
  {
    id: 4,
    name: "Chocolate Lava",
    category: "dessert",
    price: 6.5,
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    description: "Warm chocolate cake with a molten core.",
  },
  {
    id: 5,
    name: "Chicken Tacos",
    category: "non-veg",
    price: 10.0,
    image:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    description: "Spicy chicken with fresh salsa and guacamole.",
  },
  {
    id: 6,
    name: "Berry Smoothie",
    category: "dessert",
    price: 5.5,
    image:
      "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    description: "Mix of strawberries, blueberries and yoghurt.",
  },
];

/* ============ STATE & ELEMENTS ============ */
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const menuContainer = document.getElementById("menu-container");
const cartSidebar = document.getElementById("cart-sidebar");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalElement = document.getElementById("cart-total");
const cartCountElement = document.getElementById("cart-count");

/* ============ INITIALIZATION ============ */
document.addEventListener("DOMContentLoaded", () => {
  renderMenu("all");
  updateCartUI();
  setGreeting();
});

/* ============ MENU LOGIC ============ */
function renderMenu(category) {
  menuContainer.innerHTML = "";

  const filteredItems =
    category === "all"
      ? foodItems
      : foodItems.filter((item) => item.category === category);

  filteredItems.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("food__card");
    card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="food__img">
            <h3 class="food__title">${item.name}</h3>
            <p class="food__desc">${item.description}</p>
            <div class="food__price">
                $${item.price.toFixed(2)}
                <button class="add-btn" onclick="addToCart(${item.id})">
                    <i class="ri-add-line"></i>
                </button>
            </div>
        `;
    menuContainer.appendChild(card);
  });
}

/* ============ CART LOGIC ============ */
function addToCart(id) {
  const item = foodItems.find((p) => p.id === id);
  const existingItem = cart.find((c) => c.id === id);

  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
  showToast("Item added to cart!");
}

function updateCartUI() {
  // Save to LocalStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update Badge
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  cartCountElement.textContent = totalQty;

  // Render Items
  cartItemsContainer.innerHTML = "";
  let totalPrice = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<div class="empty-cart-msg">Your cart is empty!</div>';
  } else {
    cart.forEach((item) => {
      totalPrice += item.price * item.qty;
      const div = document.createElement("div");
      div.classList.add("cart__item");
      div.innerHTML = `
                <img src="${item.image}" alt="" class="cart__img">
                <div class="cart__details">
                    <h4>${item.name}</h4>
                    <span>$${item.price.toFixed(2)}</span>
                </div>
                <div class="cart__actions">
                    <div class="cart__amount-control">
                        <button class="qty-btn" onclick="changeQty(${
                          item.id
                        }, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${
                          item.id
                        }, 1)">+</button>
                    </div>
                    <i class="ri-delete-bin-line remove-item" onclick="removeItem(${
                      item.id
                    })"></i>
                </div>
            `;
      cartItemsContainer.appendChild(div);
    });
  }

  cartTotalElement.textContent = `$${totalPrice.toFixed(2)}`;
}

function changeQty(id, change) {
  const item = cart.find((c) => c.id === id);
  if (item) {
    item.qty += change;
    if (item.qty <= 0) removeItem(id);
    else updateCartUI();
  }
}

function removeItem(id) {
  cart = cart.filter((c) => c.id !== id);
  updateCartUI();
}

/* ============ UI INTERACTIONS ============ */
// Filter Buttons
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".active-filter").classList.remove("active-filter");
    btn.classList.add("active-filter");
    renderMenu(btn.dataset.filter);
  });
});

// Search
document.getElementById("search-input").addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const cards = document.querySelectorAll(".food__card");
  cards.forEach((card) => {
    const title = card.querySelector(".food__title").innerText.toLowerCase();
    if (title.includes(term)) card.style.display = "block";
    else card.style.display = "none";
  });
});

// Toggle Cart Sidebar
const cartBtn = document.getElementById("cart-btn");
const closeCart = document.getElementById("cart-close");
cartBtn.addEventListener("click", () => cartSidebar.classList.add("show-cart"));
closeCart.addEventListener("click", () =>
  cartSidebar.classList.remove("show-cart")
);

// Dark Mode Logic
const themeButton = document.getElementById("theme-button");
const darkTheme = "dark-theme";
const iconTheme = "ri-sun-line";

const selectedTheme = localStorage.getItem("selected-theme");
const selectedIcon = localStorage.getItem("selected-icon");

const getCurrentTheme = () =>
  document.body.classList.contains(darkTheme) ? "dark" : "light";
const getCurrentIcon = () =>
  themeButton.classList.contains(iconTheme) ? "ri-moon-line" : "ri-sun-line";

if (selectedTheme) {
  document.body.classList[selectedTheme === "dark" ? "add" : "remove"](
    darkTheme
  );
  themeButton.classList[selectedIcon === "ri-moon-line" ? "add" : "remove"](
    iconTheme
  );
}

themeButton.addEventListener("click", () => {
  document.body.classList.toggle(darkTheme);
  themeButton.classList.toggle(iconTheme);
  localStorage.setItem("selected-theme", getCurrentTheme());
  localStorage.setItem("selected-icon", getCurrentIcon());
});

// Mobile Menu
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

// Toast Notification
function showToast(message) {
  const x = document.getElementById("toast");
  x.textContent = message;
  x.className = "show";
  setTimeout(function () {
    x.className = x.className.replace("show", "");
  }, 3000);
}

// Greeting Logic
function setGreeting() {
  const hour = new Date().getHours();
  const greetElement = document.getElementById("greeting-msg");
  let msg = "Good Morning!";
  if (hour >= 12 && hour < 17) msg = "Good Afternoon!";
  else if (hour >= 17) msg = "Good Evening!";
  greetElement.innerText = msg;
}

/* ============ CHECKOUT SIMULATION ============ */
const checkoutBtn = document.getElementById("checkout-btn");
const orderModal = document.getElementById("order-modal");
const closeModal = document.getElementById("close-modal");

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Cart is empty!");
    return;
  }
  cartSidebar.classList.remove("show-cart");
  orderModal.classList.add("active-modal");

  // Simulate API Call
  setTimeout(() => {
    document.querySelector(".modal__status").classList.add("hidden");
    document.querySelector(".modal__success").classList.remove("hidden");
    document.getElementById("order-id").innerText = Math.floor(
      Math.random() * 100000
    );

    // Clear Cart
    cart = [];
    updateCartUI();
  }, 2000);
});

closeModal.addEventListener("click", () => {
  orderModal.classList.remove("active-modal");
  // Reset Modal UI
  setTimeout(() => {
    document.querySelector(".modal__status").classList.remove("hidden");
    document.querySelector(".modal__success").classList.add("hidden");
  }, 500);
});
