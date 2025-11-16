document.addEventListener("DOMContentLoaded", () => {
    const addBtns = document.querySelectorAll(".card .btn");
    const hearts = document.querySelectorAll(".heart-icon");

    addBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            if (!localStorage.getItem("loggedIn")) {
                alert("You must login first");
            }
        });
    });

    hearts.forEach(heart => {
        heart.addEventListener("click", () => {
            if (!localStorage.getItem("loggedIn")) {
                alert("You must login first");
            }
        });
    });
});


document.addEventListener("DOMContentLoaded", () => {
    const registerBtn = document.getElementById("registerBtn");

    if (registerBtn) {
        registerBtn.addEventListener("click", () => {
            const firstName = document.getElementById("firstName").value.trim();
            const lastName = document.getElementById("lastName").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (!firstName || !lastName || !email || !password) {
                alert("Please fill all fields");
                return;
            }

            localStorage.setItem("username", firstName + " " + lastName);
            localStorage.setItem("email", email);
            localStorage.setItem("password", password);

            
            alert("Registration successful!");

      
            window.location.href = "Login.html";
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const loginBtn = document.getElementById("loginBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", () => {
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            const savedEmail = localStorage.getItem("email");
            const savedPassword = localStorage.getItem("password");
            const savedUser = localStorage.getItem("username");

            if (email === savedEmail && password === savedPassword) {
            
                localStorage.setItem("loggedIn", "true");

              
                window.location.href = "index.html";
            } else {
                alert("Wrong email or password");
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const userLink = document.getElementById("user");
    const loginBtnEl = document.querySelector(".btn1");
    const registerBtnEl = document.querySelector(".btn2");
    const logoutBtn = document.querySelector(".btn3");
    const cartIcon = document.getElementById("cart-icon");
    const cartCountEl = document.getElementById("cart-count");

    const savedUser = localStorage.getItem("username");
    const isLoggedIn = localStorage.getItem("loggedIn");
    let cartCount = parseInt(localStorage.getItem("cartCount")) || 0;

    function updateCartCount() {
        cartCountEl.textContent = cartCount;
        localStorage.setItem("cartCount", cartCount);
    }

    if (isLoggedIn && savedUser) {
       
        if (loginBtnEl) loginBtnEl.style.display = "none";
        if (registerBtnEl) registerBtnEl.style.display = "none";

        
        if (logoutBtn) logoutBtn.style.display = "inline-block";
        if (userLink) {
            userLink.style.display = "inline-block";
            const firstName = savedUser.split(" ")[0]; 
            userLink.innerHTML = `Hi, ${firstName}`;
        }
        if (cartIcon) cartIcon.style.display = "flex";

        updateCartCount();
    }

    // Logout
    if(logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedIn");
        localStorage.removeItem("cartCount");
        window.location.reload();
      });
    }
});


/* SECTION 1 — Cart System (Add / Remove / Count / Dropdown) */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- variables ---------- */
  const addToCartButtons = document.querySelectorAll(".card .btn");
  const cartCount = document.getElementById("cart-count");
  const cartIcon = document.getElementById("cart-icon");
  const cartDropdown = document.getElementById("cart-dropdown");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartItemTemplate = document.getElementById("cart-item-template");

  let cart = [];

  /* ----------  Add / Remove btn from Cart ---------- */
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {

      const card = button.closest(".card");
      const name = card.querySelector("h3").textContent;
      const price = parseFloat(
        card.querySelector("p:nth-of-type(2)").textContent.replace("Price: $", "")
      );

      const existingItem = cart.find((item) => item.name === name);

      if (!existingItem) {
        cart.push({ name, price, quantity: 1 });
        button.textContent = "Remove from Cart";
      } else {
        cart = cart.filter((item) => item.name !== name);
        button.textContent = "Add to Cart";
      }

      updateCartUI();
    });
  });


  function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItemsContainer.innerHTML = "";

    cart.forEach((item) => {
      const cartItem = cartItemTemplate.content.cloneNode(true);

      cartItem.querySelector(".item-name").textContent = item.name;
      cartItem.querySelector(".item-price").textContent = `$${(
        item.price * item.quantity
      ).toFixed(2)}`;
      cartItem.querySelector(".qty-value").textContent = item.quantity;

      const plusBtn = cartItem.querySelector(".plus");
      const minusBtn = cartItem.querySelector(".minus");

      plusBtn.addEventListener("click", () => {
        item.quantity++;
        updateCartUI();
      });

      minusBtn.addEventListener("click", () => {
        if (item.quantity > 1) {
          item.quantity--;
        } else {
          cart = cart.filter((x) => x.name !== item.name);
          const btn = [...addToCartButtons].find(
            (b) =>
              b.closest(".card").querySelector("h3").textContent === item.name
          );
          if (btn) btn.textContent = "Add to Cart";
        }
        updateCartUI();
      });

      cartItemsContainer.appendChild(cartItem);
    });
  }

  cartIcon?.addEventListener("click", () => {
    cartDropdown.style.display =
      cartDropdown.style.display === "block" ? "none" : "block";
  });


  const loginButton = document.querySelector(".btn-outline");
  loginButton?.addEventListener("click", () => {
    cartIcon.style.display = "block";
    cartDropdown.style.display = "none";
    cart = [];
    updateCartUI();
  });
});


/* SECTION 2 — Cart LocalStorage */
document.addEventListener("DOMContentLoaded", () => {
  const addToCartButtons = document.querySelectorAll(".card .btn");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

 
  function saveData() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }


  addToCartButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      const name = card.querySelector("h3").textContent;
      const category = card.querySelector("p").textContent;
      const price = parseFloat(
        card.querySelector("p:nth-of-type(2)").textContent.replace("Price: $", "")
      );
      const imgSrc = card.querySelector("img").src;

      const existing = cart.find((item) => item.name === name);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ name, category, price, imgSrc, quantity: 1 });
      }

      saveData();
      updateCartCount();
    });
  });


  function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) cartCount.textContent = cart.length;
  }

  updateCartCount();



  if (document.title === "My Shopping Cart") {
    const cartContainer = document.getElementById("mycart-items");
    const totalPriceEl = document.getElementById("mycart-totalPrice");
    const cartTemplate = document.getElementById("mycart-item-template");

    function renderCart() {
      cartContainer.innerHTML = "";
      let total = 0;

      cart.forEach((item, index) => {
        const clone = cartTemplate.content.cloneNode(true);
        const pricePerItem = item.price * item.quantity;

        clone.querySelector(".mycart-img").src = item.imgSrc;
        clone.querySelector(".mycart-name").textContent = item.name;
        clone.querySelector(".mycart-category").textContent = item.category;
        clone.querySelector(".mycart-price").textContent =
          `Price: $${pricePerItem}`;
        clone.querySelector(".mycart-qty").textContent = item.quantity;

        total += pricePerItem;

        clone.querySelector(".plus").addEventListener("click", () => {
          item.quantity++;
          saveData();
          renderCart();
        });

        clone.querySelector(".minus").addEventListener("click", () => {
          if (item.quantity > 1) {
            item.quantity--;
          } else {
            cart.splice(index, 1);
          }
          saveData();
          renderCart();
        });

        clone.querySelector(".mycart-remove-btn").addEventListener("click", () => {
          cart.splice(index, 1);
          saveData();
          renderCart();
        });

        cartContainer.appendChild(clone);
      });

      totalPriceEl.textContent = `Total: $${total}`;
    }

    renderCart();
  }
});





//////////////////////////favorites//////////////////////


(function () {
  document.addEventListener("DOMContentLoaded", function () {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    function saveFavorites() {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    }

 
    document.body.addEventListener("click", function (ev) {
      const heart = ev.target.closest(".heart-icon");
      if (!heart) return;

      const card = heart.closest(".card");
      if (!card) return;

      const id = card.dataset.id || Math.random().toString(36).slice(2,9);
      const name = card.querySelector("h3")?.innerText.trim() || "No name";
      const category = (card.querySelector("p")?.innerText.replace("Category:", "").trim()) || "";
      const img = card.querySelector("img")?.src || "";

      const product = { id: id, name, category, img };

      const exists = favorites.some(item => item.id === product.id);
      if (exists) {
   
        favorites = favorites.filter(item => item.id !== product.id);
        heart.classList.remove("liked");
      } else {
        favorites.push(product);
        heart.classList.add("liked");
      }

      saveFavorites();
      displayFavorites();
    });

 
    function displayFavorites() {
      const favContainer = document.getElementById("fav-items");
      const template = document.getElementById("fav-item-template");
      if (!favContainer || !template) return;

      favContainer.innerHTML = "";

      if (favorites.length === 0) {
        favContainer.innerHTML = "<p>No favorites yet.</p>";
        return;
      }

      favorites.forEach(item => {
        const clone = template.content.cloneNode(true);

        clone.querySelector(".fav-img").src = item.img;
        clone.querySelector(".fav-name").innerText = item.name;
        clone.querySelector(".fav-category").innerText = item.category;

  
        const heartIcon = clone.querySelector(".fav-heart");
        heartIcon.classList.add("liked");
        heartIcon.style.cursor = "pointer";
        heartIcon.dataset.id = item.id; 

        favContainer.appendChild(clone);
      });
    }

    
    document.getElementById("fav-items")?.addEventListener("click", function(ev){
      const heart = ev.target.closest(".fav-heart");
      if(!heart) return;

      const id = heart.dataset.id;
     
      favorites = favorites.filter(item => item.id !== id);
      saveFavorites();
      displayFavorites();

      
      const cardHeart = document.querySelector(`.card[data-id="${id}"] .heart-icon`);
      if(cardHeart) cardHeart.classList.remove("liked");
    });

    
    displayFavorites();

  });
})();

