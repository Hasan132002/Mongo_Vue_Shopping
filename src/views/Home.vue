<template>
  <div class="home">

    <!-- HERO SECTION -->
    <section class="hero">
      <h1>Shop Smart, Live Better</h1>
      <p>Best gadgets & accessories at amazing prices</p>
      <router-link class="btn" to="/products">Shop Now</router-link>
    </section>

    <!-- SLIDER / CAROUSEL -->
    <section class="slider">
      <div
        v-for="(img, index) in sliderImages"
        :key="index"
        class="slide"
        :class="{ active: index === currentSlide }"
      >
        <img :src="img" />
      </div>
    </section>

    <!-- FEATURES -->
    <section class="features">
      <div class="feature-box">🚚 Free Shipping</div>
      <div class="feature-box">💳 Secure Payment</div>
      <div class="feature-box">🎁 Special Offers</div>
      <div class="feature-box">⭐ Premium Quality</div>
    </section>

    <!-- CATEGORIES -->
    <section class="categories">
      <h2>Shop by Category</h2>
      <div class="cat-grid">
        <div class="cat-box">📱 Mobiles</div>
        <div class="cat-box">💻 Laptops</div>
        <div class="cat-box">🎧 Headphones</div>
        <div class="cat-box">⌚ Smart Watches</div>
      </div>
    </section>

    <!-- FEATURED PRODUCTS -->
    <section class="products">
      <h2>Featured Products</h2>
      <div class="product-grid">
        <div v-for="p in products" :key="p._id" class="product-card">
          <img :src="getProductImage(p)" />
          <h3>{{ p.name }}</h3>
          <p>$ {{ p.price }}</p>
          <router-link :to="`/product/${p._id}`" class="btn small">View</router-link>
        </div>
      </div>
    </section>

    <!-- SPECIAL DEALS -->
    <section class="deals">
      <h2>Special Deals</h2>
      <div class="deal-grid">
        <div class="deal-card">🔥 50% off on Mobiles</div>
        <div class="deal-card">💻 Laptop Mega Sale</div>
        <div class="deal-card">🎧 Headphones Discounts</div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="testimonials">
      <h2>What Our Customers Say</h2>
      <div class="testimonial-grid">
        <div class="testimonial-card">
          <p>"Amazing products and fast delivery!"</p>
          <h4>- Ilina R.</h4>
        </div>
        <div class="testimonial-card">
          <p>"Great customer support and quality."</p>
          <h4>- Adam K.</h4>
        </div>
        <div class="testimonial-card">
          <p>"I love this store! Highly recommended."</p>
          <h4>- Jack S.</h4>
        </div>
      </div>
    </section>

    <!-- BLOG / NEWS -->
    <section class="blog">
      <h2>Latest News</h2>
      <div class="blog-grid">
        <div class="blog-card">📱 Top 10 Smartphones 2025</div>
        <div class="blog-card">💻 Laptop Buying Guide</div>
        <div class="blog-card">🎧 Best Headphones for Music</div>
      </div>
    </section>

    <!-- NEWSLETTER -->
    <section class="newsletter">
      <h2>Subscribe for Offers</h2>
      <input placeholder="Enter your email" />
      <button>Subscribe</button>
    </section>

  </div>
</template>

<script>
import { getProducts } from "../services/api";

export default {
  name: "HomePage",
  data() {
    return {
      products: [],
      currentSlide: 0,
      sliderImages: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
      ]
    };
  },
  mounted() {
    this.loadProducts();
    this.startSlider();
  },
  methods: {
    loadProducts() {
      getProducts(1, 8)
        .then(res => {
          this.products = res.data.products;
        })
        .catch(err => {
          console.error("API Error:", err);
        });
    },
    getProductImage(p) {
      if (p.images && p.images.length > 0 && p.images[0]) return p.images[0];
      return require("../assets/phone.png");
    },
    startSlider() {
      setInterval(() => {
        this.currentSlide = (this.currentSlide + 1) % this.sliderImages.length;
      }, 3000);
    }
  }
};
</script>

<style>
.home { font-family: Arial, sans-serif; }

/* HERO */
.hero {
  background: linear-gradient(to right, #ff6a00, #ee0979);
  color: white;
  padding: 60px 20px;
  text-align: center;
}
.hero .btn {
  background: white;
  color: black;
  padding: 10px 20px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: bold;
}

/* SLIDER */
.slider { height: 300px; position: relative; overflow: hidden; margin-bottom: 40px; }
.slide { position: absolute; width: 100%; height: 300px; opacity: 0; transition: 1s; }
.slide img { width: 100%; height: 100%; object-fit: cover; }
.slide.active { opacity: 1; }

/* FEATURES */
.features {
  display: flex; justify-content: space-around; padding: 30px; background: #f8f8f8;
}
.feature-box { background: white; padding: 15px 30px; border-radius: 8px; font-size: 18px; }

/* CATEGORIES */
.categories { text-align: center; padding: 40px 20px; }
.cat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-top: 20px; }
.cat-box { background: #222; color: white; padding: 25px 10px; border-radius: 10px; font-size: 18px; }

/* PRODUCTS */
.products { padding: 40px 20px; background: #f2f2f2; }
.product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; margin-top: 20px; }
.product-card { background: white; padding: 15px; border-radius: 10px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1); transition: transform 0.2s; }
.product-card:hover { transform: translateY(-5px); }
.product-card img { width: 100%; height: 150px; object-fit: cover; }
.btn.small { display: inline-block; margin-top: 10px; background: #ff6a00; color: white; padding: 6px 14px; border-radius: 6px; text-decoration: none; }

/* DEALS */
.deals { padding: 40px 20px; text-align: center; }
.deal-grid { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; margin-top: 20px; }
.deal-card { background: #ff6a00; color: white; padding: 25px 30px; border-radius: 10px; font-weight: bold; font-size: 18px; transition: transform 0.2s; }
.deal-card:hover { transform: translateY(-5px); }

/* TESTIMONIALS */
.testimonials { background: #f8f8f8; padding: 50px 20px; text-align: center; }
.testimonial-grid { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; margin-top: 30px; }
.testimonial-card { background: white; padding: 20px; border-radius: 10px; width: 250px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }

.blog { padding: 40px 20px; text-align: center; }
.blog-grid { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; margin-top: 20px; }
.blog-card { background: #222; color: white; padding: 20px; border-radius: 10px; width: 250px; }

.newsletter { background: black; color: white; text-align: center; padding: 40px 20px; margin-top: 40px; }
.newsletter input { padding: 10px; width: 250px; margin: 10px 0; border-radius: 5px; border: none; }
.newsletter button { padding: 10px 20px; background: orange; border: none; font-weight: bold; border-radius: 5px; cursor: pointer; }
.newsletter button:hover { background: #ff6a00; }

</style>
