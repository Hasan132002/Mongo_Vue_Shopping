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

    <div class="product-detail-page" v-if="product">

      <div class="product-main">
        <div class="image-carousel">
          <img :src="getProductImage(product, mainImageIndex)" class="main-img" @error="handleImgError"/>
          <div class="thumbnails">
            <img
              v-for="(img, index) in product.images"
              :key="index"
              :src="img"
              @click="setMainImage(index)"
              :class="{active: mainImageIndex === index}"
            />
          </div>
        </div>

        <div class="product-info">
          <h1>{{ product.name }}</h1>
          <p class="price">$ {{ product.price }}</p>
          <p class="desc">{{ product.description }}</p>

          <div class="actions">
            <input type="number" v-model.number="quantity" min="1" />
            <button @click="handleAddToCart">Add to Cart</button>
            <span class="cart-counter">Cart: {{ cartCount }}</span>
          </div>
        </div>
      </div>

      <section class="related-products">
        <h2>Other Products You May Like</h2>
        <div class="product-grid">
          <div v-for="p in relatedProducts" :key="p._id" class="product-card">
            <img :src="getProductImage(p)" @error="handleImgError" />
            <h3>{{ p.name }}</h3>
            <p class="related-price">$ {{ p.price }}</p>
            <router-link :to="`/product/${p._id}`" class="btn">View</router-link>
          </div>
        </div>
      </section>

      <div class="auth-popup" v-if="showAuthPopup">
        <div class="auth-box">
          <h2 v-if="!isLogin">Sign Up</h2>
          <h2 v-else>Login</h2>

          <form @submit.prevent="isLogin ? login() : register()">
            <input v-model="auth.name" v-if="!isLogin" placeholder="Full Name" required />
            <input v-model="auth.email" placeholder="Email" required />
            <div class="password-group-popup">
              <input v-model="auth.password" :type="showPass ? 'text' : 'password'" placeholder="Password" required />
              <span class="toggle-pass-popup" @click="showPass = !showPass">{{ showPass ? '&#128065;' : '&#128064;' }}</span>
            </div>
            <button type="submit">{{ isLogin ? "Login" : "Sign Up" }}</button>
          </form>

          <p @click="toggleAuth">
            {{ isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login" }}
          </p>
          <button class="popup-close-btn" @click="showAuthPopup = false">&#10005;</button>
        </div>
      </div>

    </div>

    <footer class="footer">
      <p>© 2025 Vue 2 E-Commerce</p>
    </footer>
  </div>
</template>

<script>
import { getProductById, getProducts, addToCart, getCart, loginUser, registerUser } from "../services/api";

export default {
  name: "ProductDetailPage",
  data() {
    return {
      product: null,
      mainImageIndex: 0,
      quantity: 1,
      relatedProducts: [],
      cartCount: 0,
      showAuthPopup: false,
      isLogin: true,
      showPass: false,
      auth: {
        name: "",
        email: "",
        password: ""
      },
      cart: null,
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
    validCartProducts() {
      if (!this.cart || !this.cart.products) return [];
      return this.cart.products.filter(item => item.product);
    }
  },
  mounted() {
    this.loadProduct();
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
  watch: {
    "$route.params.id"() {
      this.loadProduct();
    }
  },
  methods: {
    loadProduct() {
      const id = this.$route.params.id;
      this.mainImageIndex = 0;
      this.quantity = 1;
      getProductById(id).then(res => {
        this.product = res.data;
      });
      this.loadRelatedProducts();
      this.loadCartCount();
      window.scrollTo(0, 0);
    },
    setMainImage(index) {
      this.mainImageIndex = index;
    },
    getProductImage(p, index = 0) {
      return (p.images && p.images[index]) || require("../assets/phone.png");
    },
    handleAddToCart() {
      const token = localStorage.getItem("token");
      if (!token) {
        this.showAuthPopup = true;
        return;
      }
      this.addProductToCart(token);
    },
    addProductToCart(token) {
      if (token) localStorage.setItem("token", token);
      addToCart(this.product._id, this.quantity)
        .then(res => {
          const products = res?.data?.products || [];
          this.cartCount = products.length;
          this.$bus.$emit("cart-updated");
          alert(`${this.quantity} x ${this.product.name} added to cart!`);
        })
        .catch(err => {
          console.error(err);
          alert(err.response?.data?.message || err.message || "Error adding to cart!");
        });
    },
    loadRelatedProducts() {
      getProducts(1, 6).then(res => {
        this.relatedProducts = res.data.products.filter(p => p._id !== this.$route.params.id);
      });
    },
    loadCartCount() {
      const token = localStorage.getItem("token");
      if (!token) return;
      getCart()
        .then(res => {
          this.cartCount = res?.data?.products?.length || 0;
        })
        .catch(err => console.error(err));
    },
    toggleAuth() {
      this.isLogin = !this.isLogin;
    },
    login() {
      loginUser(this.auth)
        .then(res => {
          const token = res?.data?.token;
          if (!token) throw new Error("Token not found");
          localStorage.setItem("token", token);
          this.showAuthPopup = false;
          this.auth = { name: "", email: "", password: "" };
          this.addProductToCart(token);
        })
        .catch(err => alert(err.response?.data?.message || err.message || "Login failed"));
    },
    handleImgError(e) {
      e.target.src = require("../assets/phone.png");
    },
    register() {
      registerUser(this.auth)
        .then(res => {
          const token = res?.data?.token;
          if (!token) throw new Error("Token not found");
          localStorage.setItem("token", token);
          this.showAuthPopup = false;
          this.auth = { name: "", email: "", password: "" };
          this.addProductToCart(token);
        })
        .catch(err => alert(err.response?.data?.message || err.message || "Registration failed"));
    },
    openSidebar() {
      this.mobileMenu = false;
      this.showSidebar = true;
      this.loadCart();
    },
    closeSidebar() {
      this.showSidebar = false;
    },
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

.product-detail-page { padding: 30px; font-family: Arial, sans-serif; }
.product-main { display: flex; flex-wrap: wrap; gap: 30px; }
.image-carousel { flex: 1; min-width: 300px; }
.main-img { width: 100%; height: 400px; object-fit: cover; border-radius: 10px; }
.thumbnails { display: flex; gap: 10px; margin-top: 10px; }
.thumbnails img { width: 70px; height: 70px; cursor: pointer; opacity: 0.7; border-radius: 5px; transition: 0.2s; }
.thumbnails img.active, .thumbnails img:hover { opacity: 1; border: 2px solid #ff6a00; }
.product-info { flex: 1; min-width: 300px; }
.product-info .price { font-size: 24px; color: #ff6a00; margin: 10px 0; }
.actions { display: flex; align-items: center; gap: 10px; margin-top: 10px; }
.actions input { width: 60px; padding: 5px; }
.actions button { background: #ff6a00; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
.cart-counter { margin-left: 15px; font-weight: bold; }

.related-products { margin-top: 50px; }
.related-products .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; }
.related-products .product-card { background: #fff; border-radius: 10px; padding: 10px; text-align: center; box-shadow: 0 2px 6px rgba(0,0,0,0.1); transition: transform 0.3s, box-shadow 0.3s; }
.related-products .product-card:hover { transform: translateY(-4px); box-shadow: 0 6px 16px rgba(0,0,0,0.15); }
.related-products .product-card img { width: 100%; height: 160px; object-fit: cover; border-radius: 8px; }
.related-products .product-card h3 { font-size: 14px; margin: 10px 0 5px; color: #333; }
.related-products .related-price { font-size: 16px; font-weight: bold; color: #ff6a00; margin: 5px 0; }
.related-products .btn { display: inline-block; background: #ff6a00; color: white; padding: 6px 14px; border-radius: 6px; text-decoration: none; font-size: 13px; font-weight: 600; margin-top: 5px; transition: background 0.2s; }
.related-products .btn:hover { background: #e65c00; }

.auth-popup { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); display: flex; justify-content: center; align-items: center; z-index: 2000; }
.auth-box { background: white; padding: 35px 30px; border-radius: 16px; position: relative; width: 380px; max-width: 90%; text-align: center; box-shadow: 0 20px 60px rgba(0,0,0,0.2); }
.auth-box h2 { margin: 0 0 20px; color: #222; }
.auth-box input { width: 100%; margin: 8px 0; padding: 13px 16px; border-radius: 10px; border: 1px solid #ddd; font-size: 15px; outline: none; box-sizing: border-box; }
.auth-box input:focus { border-color: #ff6a00; }
.auth-box .password-group-popup { position: relative; }
.auth-box .password-group-popup input { padding-right: 45px; }
.auth-box .toggle-pass-popup { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); cursor: pointer; font-size: 18px; user-select: none; }
.auth-box button[type="submit"] { background: #ff6a00; color: white; border: none; padding: 13px; width: 100%; border-radius: 10px; cursor: pointer; margin-top: 10px; font-size: 16px; font-weight: 600; }
.auth-box button[type="submit"]:hover { background: #e65c00; }
.auth-box .popup-close-btn { position: absolute; top: 12px; right: 12px; cursor: pointer; background: none; border: none; color: #999; font-size: 18px; }
.auth-box .popup-close-btn:hover { color: #333; }
.auth-box p { cursor: pointer; color: #666; font-size: 14px; text-align: center; margin-top: 15px; }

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
  .product-detail-page { padding: 15px; }
  .product-main { flex-direction: column; gap: 20px; }
  .image-carousel { min-width: auto; }
  .main-img { height: 280px; }
  .product-info { min-width: auto; }
  .product-info h1 { font-size: 22px; }
  .actions { flex-wrap: wrap; }
  .related-products .product-grid { grid-template-columns: repeat(2, 1fr); }
}

@media screen and (max-width: 480px) {
  .main-img { height: 220px; }
  .thumbnails img { width: 50px; height: 50px; }
  .related-products .product-grid { grid-template-columns: 1fr; }
}
</style>
