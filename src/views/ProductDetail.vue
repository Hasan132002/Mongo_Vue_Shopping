<template>
  <div class="product-detail-page" v-if="product">

    <!-- IMAGE CAROUSEL -->
    <div class="product-main">
      <div class="image-carousel">
        <img :src="getProductImage(product, mainImageIndex)" class="main-img"/>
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

      <!-- PRODUCT INFO -->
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

    <!-- RELATED PRODUCTS -->
    <section class="related-products">
      <h2>Other Products You May Like</h2>
      <div class="product-grid">
        <div v-for="p in relatedProducts" :key="p._id" class="product-card">
          <img :src="getProductImage(p)" />
          <h3>{{ p.name }}</h3>
          <p>$ {{ p.price }}</p>
          <router-link :to="`/product/${p._id}`" class="btn">View</router-link>
        </div>
      </div>
    </section>

    <!-- LOGIN / SIGNUP POPUP -->
    <div class="auth-popup" v-if="showAuthPopup">
      <div class="auth-box">
        <h2 v-if="!isLogin">Sign Up</h2>
        <h2 v-else>Login</h2>

        <form @submit.prevent="isLogin ? login() : register()">
          <input v-model="auth.name" v-if="!isLogin" placeholder="Full Name" required />
          <input v-model="auth.email" placeholder="Email" required />
          <input v-model="auth.password" type="password" placeholder="Password" required />
          <button type="submit">{{ isLogin ? "Login" : "Sign Up" }}</button>
        </form>

        <p @click="toggleAuth">
          {{ isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login" }}
        </p>
        <button class="close-btn" @click="showAuthPopup = false">X</button>
      </div>
    </div>

  </div>
</template>

<script>
import axios from "axios";
import { getProductById, getProducts } from "../services/api";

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
      auth: {
        name: "",
        email: "",
        password: ""
      }
    };
  },
  mounted() {
    const id = this.$route.params.id;
    getProductById(id).then(res => {
      this.product = res.data;
    });
    this.loadRelatedProducts();
    this.loadCartCount();
  },
  methods: {
    setMainImage(index) {
      this.mainImageIndex = index;
    },
    getProductImage(p, index = 0) {
      return (p.images && p.images[index]) || require("../assets/phone.png");
    },

    // 🔹 Add to Cart Handler
    handleAddToCart() {
      const token = localStorage.getItem("token");
      if (!token) {
        this.showAuthPopup = true;
        return;
      }
      this.addProductToCart(token);
    },

    // 🔹 Actual Add to Cart API call
    addProductToCart(token) {
      axios.post(
        "http://localhost:5000/api/cart",
        {
          productId: this.product._id,
          quantity: this.quantity
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      .then(res => {
        const products = res?.data?.products || [];
        this.cartCount = products.length;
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
      axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => {
        this.cartCount = res?.data?.products?.length || 0;
      })
      .catch(err => console.error(err));
    },

    toggleAuth() {
      this.isLogin = !this.isLogin;
    },

    login() {
      axios.post("http://localhost:5000/api/auth/login", this.auth)
        .then(res => {
          const token = res?.data?.token;
          if (!token) throw new Error("Token not found");
          localStorage.setItem("token", token);
          this.showAuthPopup = false;
          this.auth = { name: "", email: "", password: "" };
          this.addProductToCart(token); // add to cart after login
        })
        .catch(err => alert(err.response?.data?.message || err.message || "Login failed"));
    },

    register() {
      axios.post("http://localhost:5000/api/auth/register", this.auth)
        .then(res => {
          const token = res?.data?.token;
          if (!token) throw new Error("Token not found");
          localStorage.setItem("token", token);
          this.showAuthPopup = false;
          this.auth = { name: "", email: "", password: "" };
          this.addProductToCart(token); // add to cart after registration
        })
        .catch(err => alert(err.response?.data?.message || err.message || "Registration failed"));
    }

  }
};
</script>

<style>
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
.related-products .product-card { background: #fff; border-radius: 10px; padding: 10px; text-align: center; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }

.auth-popup { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); display: flex; justify-content: center; align-items: center; }
.auth-box { background: white; padding: 30px; border-radius: 10px; position: relative; width: 300px; }
.auth-box input { width: 100%; margin: 8px 0; padding: 8px; border-radius: 6px; border: 1px solid #ccc; }
.auth-box button { background: #ff6a00; color: white; border: none; padding: 10px; width: 100%; border-radius: 6px; cursor: pointer; margin-top: 10px; }
.auth-box .close-btn { position: absolute; top: 10px; right: 10px; cursor: pointer; background: red; color: white; border: none; border-radius: 50%; width: 25px; height: 25px; }
.auth-box p { cursor: pointer; color: #555; font-size: 14px; text-align: center; margin-top: 10px; }
</style>
