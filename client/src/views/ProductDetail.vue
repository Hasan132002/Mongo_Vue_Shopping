<template>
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
          <div class="password-group">
            <input v-model="auth.password" :type="showPass ? 'text' : 'password'" placeholder="Password" required />
            <span class="toggle-pass" @click="showPass = !showPass">{{ showPass ? '&#128065;' : '&#128064;' }}</span>
          </div>
          <button type="submit">{{ isLogin ? "Login" : "Sign Up" }}</button>
        </form>

        <p @click="toggleAuth">
          {{ isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login" }}
        </p>
        <button class="close-btn" @click="showAuthPopup = false">&#10005;</button>
      </div>
    </div>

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
      }
    };
  },
  mounted() {
    this.loadProduct();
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
.auth-box .password-group { position: relative; }
.auth-box .password-group input { padding-right: 45px; }
.auth-box .toggle-pass { position: absolute; right: 14px; top: 50%; transform: translateY(-50%); cursor: pointer; font-size: 18px; user-select: none; }
.auth-box button[type="submit"] { background: #ff6a00; color: white; border: none; padding: 13px; width: 100%; border-radius: 10px; cursor: pointer; margin-top: 10px; font-size: 16px; font-weight: 600; }
.auth-box button[type="submit"]:hover { background: #e65c00; }
.auth-box .close-btn { position: absolute; top: 12px; right: 12px; cursor: pointer; background: none; border: none; color: #999; font-size: 18px; }
.auth-box .close-btn:hover { color: #333; }
.auth-box p { cursor: pointer; color: #666; font-size: 14px; text-align: center; margin-top: 15px; }

@media screen and (max-width: 768px) {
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
