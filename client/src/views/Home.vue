<template>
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
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1920&q=80",
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=1920&q=80"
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
    }
  }
};
</script>

<style scoped>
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
