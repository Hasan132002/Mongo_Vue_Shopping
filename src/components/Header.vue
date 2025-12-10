<template>
  <div>
    <!-- HEADER -->
    <header class="header">
      <div class="logo">🔥 VueShop</div>

      <nav class="work">
        <router-link to="/">Home</router-link>
        <router-link to="/products">Shop</router-link>

        <!-- CART ICON -->
        <div class="cart-wrapper" @click="toggleSidebar">
          <span class="cart-icon">🛒</span>
          <span class="cart-count">{{ cartCount }}</span>
        </div>

        <!-- LOGIN / REGISTER -->
        <div class="auth-buttons" v-if="!isLoggedIn">
          <button class="auth-btn" @click="showLoginModal = true">Login</button>
          <button class="auth-btn" @click="showRegisterModal = true">Register</button>
        </div>
        <div v-else class="auth-buttons">
          <span class="user-name">{{ userName }}</span>
          <button class="auth-btn" @click="logout">Logout</button>
        </div>
      </nav>
    </header>

    <!-- CART SIDEBAR -->
    <transition name="slide">
      <div class="cart-sidebar" v-if="showSidebar">
        <h3>Your Cart</h3>
        <div v-if="cart && cart.products.length > 0" class="cart-items">
          <div v-for="item in cart.products" :key="item.product._id" class="cart-item">
            <img :src="getProductImage(item.product)" />
            <div class="info">
              <h4>{{ item.product.name }}</h4>
              <p>{{ item.quantity }} x $ {{ item.product.price }}</p>
            </div>
          </div>
          <router-link to="/cart" class="btn" @click="closeSidebar">Go to Cart</router-link>
        </div>
        <p v-else>Your cart is empty.</p>
        <button class="close-btn" @click="closeSidebar">X</button>
      </div>
    </transition>

    <!-- LOGIN MODAL -->
    <div v-if="showLoginModal" class="modal-overlay">
      <div class="modal">
        <h3>Login</h3>
        <input type="email" placeholder="Email" v-model="loginData.email" />
        <input type="password" placeholder="Password" v-model="loginData.password" />
        <button @click="login">Login</button>
        <p>
          Don't have an account? 
          <span class="switch-link" @click="switchToRegister">Register</span>
        </p>
        <button class="close-btn" @click="showLoginModal = false">X</button>
      </div>
    </div>

    <!-- REGISTER MODAL -->
    <div v-if="showRegisterModal" class="modal-overlay">
      <div class="modal">
        <h3>Register</h3>
        <input type="text" placeholder="Name" v-model="registerData.name" />
        <input type="email" placeholder="Email" v-model="registerData.email" />
        <input type="password" placeholder="Password" v-model="registerData.password" />
        <button @click="register">Register</button>
        <p>
          Already have an account? 
          <span class="switch-link" @click="switchToLogin">Login</span>
        </p>
        <button class="close-btn" @click="showRegisterModal = false">X</button>
      </div>
    </div>

  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "AppHeader",
  data() {
    return {
      cart: null,
      cartCount: 0,
      showSidebar: false,
      showLoginModal: false,
      showRegisterModal: false,
      loginData: { email: "", password: "" },
      registerData: { name: "", email: "", password: "" },
      userName: "",
      isLoggedIn: false
    };
  },
  mounted() {
    this.loadCart();
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("name");
    if (token) {
      this.isLoggedIn = true;
      this.userName = name;
    }
  },
  methods: {
    toggleSidebar() {
      this.showSidebar = !this.showSidebar;
    },
    closeSidebar() {
      this.showSidebar = false;
    },
    getProductImage(product) {
      return (product.images && product.images[0]) || require("../assets/phone.png");
    },
    loadCart() {
      const token = localStorage.getItem("token");
      if (!token) return;
      axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        this.cart = res.data;
        this.cartCount = res.data.products?.length || 0;
      })
      .catch(err => console.error(err));
    },
    // LOGIN
login() {
  axios.post("http://localhost:5000/api/auth/login", this.loginData)
    .then(response => {
      const res = response?.data;
      if (!res || !res.token) {
        return alert("Login failed: Invalid response from server.");
      }
      localStorage.setItem("token", res.token);
      localStorage.setItem("name", res.user?.name || "User");
      this.userName = res.user?.name || "User";
      this.isLoggedIn = true;
      this.showLoginModal = false;
      this.loadCart();
      alert("Login successful!");
    })
    .catch(err => {
      console.error(err);
      const message = err?.response?.data?.message || "Something went wrong!";
      alert("Login failed: " + message);
    });
}
,
    // REGISTER
   register() {
  axios.post("http://localhost:5000/api/auth/register", this.registerData)
    .then(() => {
      alert("Registration successful! Please login.");
      this.showRegisterModal = false;
      this.showLoginModal = true;
    })
    .catch(err => {
      console.error(err);
      const message = err?.response?.data?.message || "Something went wrong!";
      alert("Registration failed: " + message);
    });
}
,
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
  background: black;
  color: white;
  position: relative;
}
.logo {
  font-size: 22px;
  font-weight: bold;
}
.header a {
  color: white;
  margin: 0 10px;
  text-decoration: none;
  font-weight: 500;
}
.cart-wrapper {
  display: flex;
  align-items: center;
  cursor: pointer;
  position: relative;
}
.cart-icon { font-size: 20px; }
.cart-count {
  background: red;
  color: white;
  font-size: 12px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 50%;
  margin-left: 5px;
}
.auth-buttons { margin-left: 20px; display: flex; gap: 10px; align-items: center; }
.auth-btn { background: #ff6a00; color: white; border: none; padding: 5px 12px; border-radius: 5px; cursor: pointer; }
.user-name { font-weight: bold; color: #fff; }

/* CART SIDEBAR */
.cart-sidebar {
  position: fixed;
  top: 0;
  right: 0;
  width: 320px;
  height: 100%;
  background: white;
  box-shadow: -2px 0 8px rgba(0,0,0,0.2);
  padding: 20px;
  z-index: 1000;
  overflow-y: auto;
}
.cart-sidebar h3 { margin-bottom: 15px; }
.cart-items { display: flex; flex-direction: column; gap: 15px; }
.cart-item { display: flex; gap: 10px; align-items: center; }
.cart-item img { width: 60px; height: 60px; object-fit: cover; border-radius: 5px; }
.cart-item .info h4 { margin: 0; font-size: 14px; }
.cart-item .info p { margin: 0; font-size: 13px; color: #555; }
.btn { background: #ff6a00; color: white; padding: 8px 16px; border-radius: 6px; text-align: center; display: block; margin-top: 15px; text-decoration: none; }
.close-btn { position: absolute; top: 10px; left: 10px; background: red; color: white; border: none; border-radius: 50%; width: 25px; height: 25px; cursor: pointer; font-weight: bold; }

/* MODAL STYLES */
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
  padding: 30px 20px;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
  position: relative;
  text-align: center;
}
.modal input {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border-radius: 6px;
  border: 1px solid #ccc;
}
.modal button {
  padding: 10px 20px;
  background: #ff6a00;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 10px;
}
.modal .switch-link {
  color: #ff6a00;
  cursor: pointer;
  font-weight: bold;
}
</style>
