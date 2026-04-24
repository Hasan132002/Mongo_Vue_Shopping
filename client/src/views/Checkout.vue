<template>
  <div>
    <header class="header">
      <div class="logo" @click="$router.push('/')">VueShop</div>

      <button class="hamburger" @click="mobileMenu = !mobileMenu">
        <span></span><span></span><span></span>
      </button>

      <nav class="nav-links" :class="{ open: mobileMenu }">
        <router-link to="/" @click.native="mobileMenu = false">Home</router-link>
        <router-link to="/products" @click.native="mobileMenu = false">Shop</router-link>

        <div class="cart-wrapper" @click="openSidebar">
          <span class="cart-icon">&#128722;</span>
          <span class="cart-count">{{ cartCount }}</span>
        </div>

        <div class="auth-buttons" v-if="!isLoggedIn">
          <button class="auth-btn" @click="showLoginModal = true; mobileMenu = false">Login</button>
          <button class="auth-btn register-btn" @click="showRegisterModal = true; mobileMenu = false">Register</button>
        </div>
        <div v-else class="auth-buttons">
          <span class="user-name">{{ userName }}</span>
          <button class="auth-btn" @click="logout">Logout</button>
        </div>
      </nav>
    </header>

    <transition name="slide">
      <div class="cart-sidebar" v-if="showSidebar">
        <div class="sidebar-header">
          <h3>Your Cart</h3>
          <button class="close-btn" @click="closeSidebar">&#10005;</button>
        </div>
        <div v-if="validCartProducts.length > 0" class="cart-items">
          <div v-for="item in validCartProducts" :key="item.product._id" class="sidebar-cart-item">
            <img :src="getProductImage(item.product)" />
            <div class="info">
              <h4>{{ item.product.name }}</h4>
              <p>{{ item.quantity }} x $ {{ item.product.price }}</p>
            </div>
          </div>
          <router-link to="/cart" class="go-cart" @click.native="closeSidebar">Go to Cart</router-link>
        </div>
        <p v-else class="empty-cart">Your cart is empty.</p>
      </div>
    </transition>
    <div v-if="showSidebar" class="sidebar-overlay" @click="closeSidebar"></div>

    <div v-if="showLoginModal" class="modal-overlay" @click.self="showLoginModal = false">
      <div class="modal">
        <button class="modal-close" @click="showLoginModal = false">&#10005;</button>
        <h3>Welcome Back</h3>
        <p class="modal-subtitle">Login to your account</p>
        <div class="input-group">
          <input type="email" placeholder="Email" v-model="loginData.email" />
        </div>
        <div class="input-group password-group">
          <input :type="showLoginPass ? 'text' : 'password'" placeholder="Password" v-model="loginData.password" />
          <span class="toggle-pass" @click="showLoginPass = !showLoginPass">{{ showLoginPass ? '&#128065;' : '&#128064;' }}</span>
        </div>
        <button class="submit-btn" @click="doLogin">Login</button>
        <p class="switch-text">
          Don't have an account?
          <span class="switch-link" @click="switchToRegister">Register</span>
        </p>
      </div>
    </div>

    <div v-if="showRegisterModal" class="modal-overlay" @click.self="showRegisterModal = false">
      <div class="modal">
        <button class="modal-close" @click="showRegisterModal = false">&#10005;</button>
        <h3>Create Account</h3>
        <p class="modal-subtitle">Sign up to get started</p>
        <div class="input-group">
          <input type="text" placeholder="Full Name" v-model="registerData.name" />
        </div>
        <div class="input-group">
          <input type="email" placeholder="Email" v-model="registerData.email" />
        </div>
        <div class="input-group password-group">
          <input :type="showRegisterPass ? 'text' : 'password'" placeholder="Password" v-model="registerData.password" />
          <span class="toggle-pass" @click="showRegisterPass = !showRegisterPass">{{ showRegisterPass ? '&#128065;' : '&#128064;' }}</span>
        </div>
        <button class="submit-btn" @click="doRegister">Register</button>
        <p class="switch-text">
          Already have an account?
          <span class="switch-link" @click="switchToLogin">Login</span>
        </p>
      </div>
    </div>

    <div class="checkout-page">
      <h1>Checkout</h1>

      <div v-if="cart && cart.products.length > 0">
        <h3>Order Summary</h3>
        <ul>
          <li v-for="item in cart.products" :key="item.product._id">
            {{ item.product.name }} x {{ item.quantity }} = $ {{ (item.product.price * item.quantity).toFixed(2) }}
          </li>
        </ul>
        <p><strong>Total: $ {{ totalPrice }}</strong></p>

        <h3>Shipping Details</h3>
        <form @submit.prevent="checkout">
          <input v-model="shipping.name" placeholder="Full Name" required />
          <input v-model="shipping.address" placeholder="Address" required />
          <input v-model="shipping.city" placeholder="City" required />
          <input v-model="shipping.zip" placeholder="ZIP Code" required />
          <input v-model="shipping.phone" placeholder="Phone" required />
          <button type="submit" class="btn">Place Order</button>
        </form>
      </div>

      <div v-else>
        <p>Your cart is empty.</p>
      </div>

      <transition name="fade">
        <div v-if="showThankYou" class="thank-you-popup">
          🎉 Thank you for placing your order! 🎉
        </div>
      </transition>
    </div>

    <footer class="footer">
      <p>© 2025 Vue 2 E-Commerce</p>
    </footer>
  </div>
</template>

<script>
import { getCart, checkoutOrder, loginUser, registerUser } from "../services/api";

export default {
  name: "CheckoutPage",
  data() {
    return {
      cart: null,
      shipping: {
        name: "",
        address: "",
        city: "",
        zip: "",
        phone: ""
      },
      showThankYou: false,
      cartCount: 0,
      showSidebar: false,
      mobileMenu: false,
      showLoginModal: false,
      showRegisterModal: false,
      showLoginPass: false,
      showRegisterPass: false,
      loginData: { email: "", password: "" },
      registerData: { name: "", email: "", password: "" },
      userName: "",
      isLoggedIn: false
    };
  },
  computed: {
    totalPrice() {
      if (!this.cart) return 0;
      return this.cart.products.reduce((acc, item) => acc + item.product.price * item.quantity, 0).toFixed(2);
    },
    validCartProducts() {
      if (!this.cart || !this.cart.products) return [];
      return this.cart.products.filter(item => item.product);
    }
  },
  mounted() {
    this.loadCart();
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("name");
    if (token) {
      this.isLoggedIn = true;
      this.userName = name;
    }
    this.$bus.$on("cart-updated", () => this.loadCart());
  },
  beforeDestroy() {
    this.$bus.$off("cart-updated");
  },
  methods: {
    loadCart() {
      const token = localStorage.getItem("token");
      if (!token) return;
      getCart()
        .then(res => {
          this.cart = res.data;
          const products = res.data?.products || [];
          this.cartCount = products.filter(item => item.product).length;
        })
        .catch(err => console.error(err));
    },
    getProductImage(product) {
      return (product.images && product.images[0]) || require("../assets/phone.png");
    },
    checkout() {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first!");
      checkoutOrder(this.shipping)
        .then(() => {
          this.showThankYou = true;
          this.cart.products = [];
          this.cartCount = 0;
          this.$bus.$emit("cart-updated");
          setTimeout(() => {
            this.showThankYou = false;
            this.$router.push("/");
          }, 3000);
        })
        .catch(err => alert("Checkout failed: " + (err?.response?.data?.message || "Something went wrong")));
    },
    openSidebar() {
      this.mobileMenu = false;
      this.showSidebar = true;
      this.loadCart();
    },
    closeSidebar() {
      this.showSidebar = false;
    },
    doLogin() {
      loginUser(this.loginData)
        .then(response => {
          const res = response?.data;
          if (!res || !res.token) {
            return alert("Login failed: Invalid response from server.");
          }
          localStorage.setItem("token", res.token);
          localStorage.setItem("name", res.name || "User");
          this.userName = res.name || "User";
          this.isLoggedIn = true;
          this.showLoginModal = false;
          this.loginData = { email: "", password: "" };
          this.loadCart();
          alert("Login successful!");
        })
        .catch(err => {
          const message = err?.response?.data?.message || "Something went wrong!";
          alert("Login failed: " + message);
        });
    },
    doRegister() {
      registerUser(this.registerData)
        .then(() => {
          alert("Registration successful! Please login.");
          this.showRegisterModal = false;
          this.showLoginModal = true;
          this.registerData = { name: "", email: "", password: "" };
        })
        .catch(err => {
          const message = err?.response?.data?.message || "Something went wrong!";
          alert("Registration failed: " + message);
        });
    },
    switchToRegister() {
      this.showLoginModal = false;
      this.showRegisterModal = true;
    },
    switchToLogin() {
      this.showRegisterModal = false;
      this.showLoginModal = true;
    },
    logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("name");
      this.isLoggedIn = false;
      this.userName = "";
      this.cart = null;
      this.cartCount = 0;
    }
  }
};
</script>

<style>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background: #111;
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
}
.logo {
  font-size: 22px;
  font-weight: bold;
  cursor: pointer;
  color: #ff6a00;
}
.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
}
.hamburger span {
  display: block;
  width: 25px;
  height: 3px;
  background: white;
  border-radius: 2px;
  transition: 0.3s;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 15px;
}
.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-links a:hover { color: #ff6a00; }
.cart-wrapper {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 8px;
  transition: background 0.2s;
}
.cart-wrapper:hover { background: rgba(255,255,255,0.1); }
.cart-icon { font-size: 22px; }
.cart-count {
  background: #ff6a00;
  color: white;
  font-size: 11px;
  font-weight: bold;
  padding: 2px 7px;
  border-radius: 50%;
  margin-left: 4px;
}
.auth-buttons { display: flex; gap: 8px; align-items: center; }
.auth-btn {
  background: #ff6a00;
  color: white;
  border: none;
  padding: 7px 16px;
  border-radius: 20px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: background 0.2s;
}
.auth-btn:hover { background: #e65c00; }
.register-btn {
  background: transparent;
  border: 1px solid #ff6a00;
  color: #ff6a00;
}
.register-btn:hover { background: #ff6a00; color: white; }
.user-name { font-weight: bold; color: #ff6a00; }

.sidebar-overlay {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.4);
  z-index: 999;
}
.cart-sidebar {
  position: fixed;
  top: 0; right: 0;
  width: 340px; height: 100%;
  background: white;
  box-shadow: -4px 0 15px rgba(0,0,0,0.15);
  padding: 25px;
  z-index: 1000;
  overflow-y: auto;
  box-sizing: border-box;
}
.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.sidebar-header h3 { margin: 0; font-size: 20px; }
.cart-items { display: flex; flex-direction: column; gap: 15px; }
.sidebar-cart-item {
  display: flex; gap: 12px; align-items: center;
  padding: 10px; background: #f9f9f9; border-radius: 8px;
}
.sidebar-cart-item img { width: 55px; height: 55px; object-fit: cover; border-radius: 6px; }
.sidebar-cart-item .info h4 { margin: 0; font-size: 14px; color: #333; }
.sidebar-cart-item .info p { margin: 4px 0 0; font-size: 13px; color: #777; }
.go-cart {
  background: #ff6a00; color: white;
  padding: 12px; border-radius: 8px;
  text-align: center; display: block;
  margin-top: 20px; text-decoration: none; font-weight: bold;
}
.empty-cart { text-align: center; color: #999; margin-top: 40px; }
.close-btn {
  background: none; border: none;
  font-size: 18px; cursor: pointer; color: #666; padding: 5px;
}
.close-btn:hover { color: #333; }
.slide-enter-active, .slide-leave-active { transition: transform 0.3s ease; }
.slide-enter, .slide-leave-to { transform: translateX(100%); }

.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center; align-items: center;
  z-index: 2000;
}
.modal {
  background: #fff;
  padding: 35px 30px;
  border-radius: 16px;
  width: 90%; max-width: 420px;
  position: relative;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}
.modal-close {
  position: absolute; top: 15px; right: 15px;
  background: none; border: none;
  font-size: 18px; cursor: pointer; color: #999; padding: 5px;
}
.modal-close:hover { color: #333; }
.modal h3 { font-size: 24px; margin: 0 0 5px; color: #222; }
.modal-subtitle { color: #888; margin-bottom: 25px; font-size: 14px; }
.input-group { position: relative; margin-bottom: 15px; }
.input-group input {
  width: 100%; padding: 13px 16px;
  border-radius: 10px; border: 1px solid #ddd;
  font-size: 15px; outline: none;
  transition: border-color 0.2s; box-sizing: border-box;
}
.input-group input:focus { border-color: #ff6a00; }
.password-group input { padding-right: 45px; }
.toggle-pass {
  position: absolute; right: 14px; top: 50%;
  transform: translateY(-50%);
  cursor: pointer; font-size: 18px; user-select: none;
}
.submit-btn {
  width: 100%; padding: 13px;
  background: #ff6a00; color: #fff;
  border: none; border-radius: 10px;
  cursor: pointer; font-size: 16px; font-weight: 600;
  margin-top: 5px; transition: background 0.2s;
}
.submit-btn:hover { background: #e65c00; }
.switch-text { margin-top: 18px; color: #666; font-size: 14px; }
.switch-link { color: #ff6a00; cursor: pointer; font-weight: bold; }
.switch-link:hover { text-decoration: underline; }

.footer {
  background: #333;
  color: white;
  padding: 10px;
  text-align: center;
}

.checkout-page {
  padding: 30px 20px;
  font-family: Arial, sans-serif;
  max-width: 600px;
  margin: auto;
}
.checkout-page input {
  width: 100%;
  padding: 10px;
  margin: 8px 0;
  border-radius: 6px;
  border: 1px solid #ccc;
  box-sizing: border-box;
}
.btn {
  padding: 10px 20px;
  background: #ff6a00;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 10px;
}

.thank-you-popup {
  position: fixed;
  top: 20%;
  left: 50%;
  transform: translateX(-50%);
  background: #d4edda;
  color: #155724;
  padding: 20px 30px;
  border-radius: 10px;
  font-size: 18px;
  font-weight: bold;
  z-index: 9999;
  text-align: center;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}

@media screen and (max-width: 768px) {
  .header {
    padding: 12px 15px;
  }
  .hamburger {
    display: flex;
  }
  .nav-links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #111;
    flex-direction: column;
    padding: 15px;
    gap: 12px;
    z-index: 99;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  }
  .nav-links.open {
    display: flex;
  }
  .nav-links a {
    padding: 10px 0;
    font-size: 16px;
  }
  .cart-wrapper {
    justify-content: center;
    padding: 10px;
    background: rgba(255,255,255,0.05);
    border-radius: 8px;
  }
  .auth-buttons {
    flex-direction: column;
    width: 100%;
  }
  .auth-btn {
    width: 100%;
    padding: 10px;
    text-align: center;
  }
  .cart-sidebar {
    width: 100%;
  }
  .modal {
    width: 95%;
    padding: 25px 20px;
  }
}
</style>
