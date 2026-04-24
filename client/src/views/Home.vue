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
          <div v-for="item in validCartProducts" :key="item.product._id" class="cart-item">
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

    <div class="home">

      <section class="hero">
        <div class="hero-content">
          <h1>Shop Smart, Live Better</h1>
          <p>Best gadgets & accessories at amazing prices</p>
          <router-link class="hero-btn" to="/products">Shop Now</router-link>
        </div>
        <div class="hero-image">
          <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&q=80" alt="Hero" />
        </div>
      </section>

      <section class="slider">
        <div
          v-for="(img, index) in sliderImages"
          :key="index"
          class="slide"
          :class="{ active: index === currentSlide }"
        >
          <img :src="img" />
        </div>
        <div class="slider-dots">
          <span
            v-for="(img, index) in sliderImages"
            :key="'dot-' + index"
            class="dot"
            :class="{ active: index === currentSlide }"
            @click="currentSlide = index"
          ></span>
        </div>
      </section>

      <section class="features">
        <div class="feature-box">
          <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=80&h=80&fit=crop&q=80" />
          <h4>Free Shipping</h4>
          <p>On orders over $50</p>
        </div>
        <div class="feature-box">
          <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=80&h=80&fit=crop&q=80" />
          <h4>Secure Payment</h4>
          <p>100% protected</p>
        </div>
        <div class="feature-box">
          <img src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=80&h=80&fit=crop&q=80" />
          <h4>Special Offers</h4>
          <p>Daily deals & discounts</p>
        </div>
        <div class="feature-box">
          <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=80&h=80&fit=crop&q=80" />
          <h4>Premium Quality</h4>
          <p>Certified products</p>
        </div>
      </section>

      <section class="categories">
        <h2>Shop by Category</h2>
        <div class="cat-grid">
          <div class="cat-box" @click="$router.push('/products')">
            <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop&q=80" />
            <span>Mobiles</span>
          </div>
          <div class="cat-box" @click="$router.push('/products')">
            <img src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop&q=80" />
            <span>Laptops</span>
          </div>
          <div class="cat-box" @click="$router.push('/products')">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop&q=80" />
            <span>Headphones</span>
          </div>
          <div class="cat-box" @click="$router.push('/products')">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop&q=80" />
            <span>Smart Watches</span>
          </div>
        </div>
      </section>

      <section class="products">
        <h2>Featured Products</h2>
        <div class="product-grid">
          <div v-for="p in products" :key="p._id" class="product-card">
            <img :src="getProductImage(p)" />
            <h3>{{ p.name }}</h3>
            <p class="product-price">$ {{ p.price }}</p>
            <router-link :to="`/product/${p._id}`" class="btn small">View Details</router-link>
          </div>
        </div>
      </section>

      <section class="deals">
        <h2>Special Deals</h2>
        <div class="deal-grid">
          <div class="deal-card">
            <img src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=250&fit=crop&q=80" />
            <div class="deal-info">
              <h3>50% off on Mobiles</h3>
              <p>Limited time offer on all smartphones</p>
              <router-link to="/products" class="deal-btn">Shop Now</router-link>
            </div>
          </div>
          <div class="deal-card">
            <img src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=250&fit=crop&q=80" />
            <div class="deal-info">
              <h3>Laptop Mega Sale</h3>
              <p>Up to 40% off on premium laptops</p>
              <router-link to="/products" class="deal-btn">Shop Now</router-link>
            </div>
          </div>
          <div class="deal-card">
            <img src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=250&fit=crop&q=80" />
            <div class="deal-info">
              <h3>Headphones Discounts</h3>
              <p>Premium audio at best prices</p>
              <router-link to="/products" class="deal-btn">Shop Now</router-link>
            </div>
          </div>
        </div>
      </section>

      <section class="testimonials">
        <h2>What Our Customers Say</h2>
        <div class="testimonial-grid">
          <div class="testimonial-card">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80" class="avatar" />
            <p>"Amazing products and fast delivery! Will definitely order again."</p>
            <h4>Ilina R.</h4>
            <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          </div>
          <div class="testimonial-card">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80" class="avatar" />
            <p>"Great customer support and quality products. Highly recommend!"</p>
            <h4>Adam K.</h4>
            <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          </div>
          <div class="testimonial-card">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80" class="avatar" />
            <p>"I love this store! Best prices and the items are always genuine."</p>
            <h4>Jack S.</h4>
            <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9734;</span>
          </div>
        </div>
      </section>

      <section class="newsletter">
        <h2>Subscribe for Offers</h2>
        <p>Get the latest deals and discounts straight to your inbox</p>
        <div class="newsletter-form">
          <input placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </section>

    </div>

    <footer class="footer">
      <p>© 2025 Vue 2 E-Commerce</p>
    </footer>
  </div>
</template>

<script>
import { getProducts, getCart, loginUser, registerUser } from "../services/api";

export default {
  name: "HomePage",
  data() {
    return {
      products: [],
      currentSlide: 0,
      sliderImages: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1920&q=80"
      ],
      cart: null,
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
    validCartProducts() {
      if (!this.cart || !this.cart.products) return [];
      return this.cart.products.filter(item => item.product);
    }
  },
  mounted() {
    this.loadProducts();
    this.startSlider();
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
    loadProducts() {
      getProducts(1, 8)
        .then(res => {
          this.products = res.data.products || [];
        })
        .catch(err => console.error(err));
    },
    getProductImage(p) {
      if (p.images && p.images.length > 0 && p.images[0]) return p.images[0];
      return require("../assets/phone.png");
    },
    startSlider() {
      setInterval(() => {
        this.currentSlide = (this.currentSlide + 1) % this.sliderImages.length;
      }, 4000);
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

<style scoped>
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
.cart-item {
  display: flex; gap: 12px; align-items: center;
  padding: 10px; background: #f9f9f9; border-radius: 8px;
}
.cart-item img { width: 55px; height: 55px; object-fit: cover; border-radius: 6px; }
.cart-item .info h4 { margin: 0; font-size: 14px; color: #333; }
.cart-item .info p { margin: 4px 0 0; font-size: 13px; color: #777; }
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

.home {
  font-family: 'Segoe UI', Arial, sans-serif;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 60px 40px;
  background: linear-gradient(135deg, #ff6a00, #ee0979);
  color: white;
  gap: 30px;
}
.hero-content {
  flex: 1;
}
.hero-content h1 {
  font-size: 42px;
  margin-bottom: 15px;
  line-height: 1.2;
}
.hero-content p {
  font-size: 18px;
  margin-bottom: 25px;
  opacity: 0.9;
}
.hero-btn {
  background: white;
  color: #ff6a00;
  padding: 14px 32px;
  border-radius: 30px;
  text-decoration: none;
  font-weight: bold;
  font-size: 16px;
  transition: transform 0.2s, box-shadow 0.2s;
  display: inline-block;
}
.hero-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}
.hero-image {
  flex: 1;
  text-align: center;
}
.hero-image img {
  max-width: 400px;
  width: 100%;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

.slider {
  height: 350px;
  position: relative;
  overflow: hidden;
}
.slide {
  position: absolute;
  width: 100%;
  height: 350px;
  opacity: 0;
  transition: opacity 1s ease;
}
.slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.slide.active {
  opacity: 1;
}
.slider-dots {
  position: absolute;
  bottom: 15px;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 10px;
}
.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(255,255,255,0.5);
  cursor: pointer;
  transition: background 0.3s;
}
.dot.active {
  background: #ff6a00;
}

.features {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 40px 30px;
  background: #f8f8f8;
}
.feature-box {
  background: white;
  padding: 25px 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
  transition: transform 0.2s;
}
.feature-box:hover {
  transform: translateY(-3px);
}
.feature-box img {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 12px;
}
.feature-box h4 {
  margin: 0 0 5px;
  color: #333;
}
.feature-box p {
  margin: 0;
  color: #888;
  font-size: 13px;
}

.categories {
  text-align: center;
  padding: 50px 30px;
}
.categories h2 {
  font-size: 28px;
  margin-bottom: 30px;
  color: #222;
}
.cat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
.cat-box {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  height: 200px;
}
.cat-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.cat-box:hover img {
  transform: scale(1.08);
}
.cat-box span {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0,0,0,0.8));
  color: white;
  padding: 15px;
  font-size: 18px;
  font-weight: bold;
}

.products {
  padding: 50px 30px;
  background: #f2f2f2;
}
.products h2 {
  text-align: center;
  font-size: 28px;
  margin-bottom: 30px;
  color: #222;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
.product-card {
  background: white;
  padding: 0;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
  transition: transform 0.2s, box-shadow 0.2s;
  overflow: hidden;
}
.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.12);
}
.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.product-card h3 {
  margin: 12px 15px 5px;
  font-size: 16px;
  color: #333;
}
.product-price {
  color: #ff6a00;
  font-weight: bold;
  font-size: 18px;
  margin: 5px 0;
}
.btn.small {
  display: inline-block;
  margin: 10px 0 15px;
  background: #ff6a00;
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
  text-decoration: none;
  font-size: 14px;
  transition: background 0.2s;
}
.btn.small:hover {
  background: #e65c00;
}

.deals {
  padding: 50px 30px;
  text-align: center;
}
.deals h2 {
  font-size: 28px;
  margin-bottom: 30px;
  color: #222;
}
.deal-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}
.deal-card {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.2s;
  background: white;
}
.deal-card:hover {
  transform: translateY(-5px);
}
.deal-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
.deal-info {
  padding: 20px;
  text-align: left;
}
.deal-info h3 {
  margin: 0 0 8px;
  color: #222;
}
.deal-info p {
  margin: 0 0 15px;
  color: #666;
  font-size: 14px;
}
.deal-btn {
  background: #ff6a00;
  color: white;
  padding: 8px 20px;
  border-radius: 20px;
  text-decoration: none;
  font-size: 14px;
  font-weight: bold;
}

.testimonials {
  background: #f8f8f8;
  padding: 50px 30px;
  text-align: center;
}
.testimonials h2 {
  font-size: 28px;
  margin-bottom: 30px;
  color: #222;
}
.testimonial-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}
.testimonial-card {
  background: white;
  padding: 30px 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}
.testimonial-card .avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 15px;
}
.testimonial-card p {
  color: #555;
  font-style: italic;
  margin-bottom: 15px;
  line-height: 1.5;
}
.testimonial-card h4 {
  margin: 0 0 5px;
  color: #333;
}
.testimonial-card .stars {
  color: #f39c12;
  font-size: 16px;
}

.newsletter {
  background: linear-gradient(135deg, #222, #444);
  color: white;
  text-align: center;
  padding: 50px 20px;
}
.newsletter h2 {
  font-size: 28px;
  margin-bottom: 10px;
}
.newsletter > p {
  opacity: 0.7;
  margin-bottom: 25px;
}
.newsletter-form {
  display: flex;
  justify-content: center;
  gap: 10px;
  max-width: 500px;
  margin: 0 auto;
}
.newsletter-form input {
  flex: 1;
  padding: 14px 18px;
  border-radius: 30px;
  border: none;
  font-size: 15px;
  outline: none;
}
.newsletter-form button {
  padding: 14px 28px;
  background: #ff6a00;
  color: white;
  border: none;
  font-weight: bold;
  border-radius: 30px;
  cursor: pointer;
  font-size: 15px;
  transition: background 0.2s;
}
.newsletter-form button:hover {
  background: #e65c00;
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
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 40px 20px;
  }
  .hero-content h1 {
    font-size: 28px;
  }
  .hero-image img {
    max-width: 280px;
  }
  .features {
    grid-template-columns: repeat(2, 1fr);
  }
  .cat-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .deal-grid {
    grid-template-columns: 1fr;
  }
  .testimonial-grid {
    grid-template-columns: 1fr;
  }
  .newsletter-form {
    flex-direction: column;
  }
}
</style>
