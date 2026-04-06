<template>
  <div class="product-list-page">
    <h1>Our Products</h1>

    <div v-if="products.length > 0" class="product-grid">
      <div v-for="p in products" :key="p._id" class="product-card">
        <div class="img-wrapper">
          <img :src="getProductImage(p)" />
          <div class="overlay">
            <button @click="addToCart(p)" class="add-cart-btn">Add to Cart 🛒</button>
          </div>
          <div v-if="p.discount" class="discount-badge">{{ p.discount }}% OFF</div>
        </div>
        <div class="product-info">
          <h3>{{ p.name }}</h3>
          <div class="rating">
            ★★★★☆
          </div>
          <p class="price">$ {{ p.price.toFixed(2) }}</p>
          <p class="desc">{{ truncate(p.description, 80) }}</p>
          <router-link :to="`/product/${p._id}`" class="btn">View Details</router-link>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>No products available.</p>
    </div>

    <button v-if="products.length" @click="loadMore" class="load-more-btn">Load More</button>
  </div>
</template>

<script>
import { getProducts, addToCart as addToCartAPI } from "../services/api";

export default {
  name: "ProductListPage",
  data() {
    return {
      products: [],
      page: 1
    };
  },
  mounted() {
    this.fetchProducts();
  },
  methods: {
    fetchProducts() {
      getProducts(this.page, 12).then(res => {
        this.products = this.products.concat(res.data.products || res.data);
      });
    },
    loadMore() {
      this.page++;
      this.fetchProducts();
    },
    getProductImage(p) {
      return (p.images && p.images[0]) || require("../assets/phone.png");
    },
    truncate(text, length) {
      if (!text) return "";
      return text.length > length ? text.substring(0, length) + "..." : text;
    },
    addToCart(product) {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Please login first to add products to cart.");
        return;
      }
      addToCartAPI(product._id, 1)
        .then(() => {
          this.$bus.$emit("cart-updated");
          alert(`${product.name} added to cart!`);
        })
        .catch(err => console.error(err));
    }
  }
};
</script>

<style>
.product-list-page {
  padding: 40px 20px;
  font-family: 'Arial', sans-serif;
  background: #f8f8f8;
}
h1 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 28px;
  color: #333;
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 25px;
}
.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
  position: relative;
}
.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}
.img-wrapper {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}
.img-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.product-card:hover .img-wrapper img {
  transform: scale(1.05);
}
.overlay {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 10px;
  display: flex;
  justify-content: center;
  background: rgba(0,0,0,0.4);
  opacity: 0;
  transition: opacity 0.3s;
}
.product-card:hover .overlay {
  opacity: 1;
}
.add-cart-btn {
  background: #ff6a00;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}
.discount-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #ff3b3b;
  color: white;
  font-weight: bold;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: 12px;
}
.product-info {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.product-info h3 {
  font-size: 18px;
  margin: 0 0 8px;
  color: #222;
}
.rating {
  color: #f39c12;
  font-size: 14px;
  margin-bottom: 5px;
}
.price {
  font-size: 16px;
  font-weight: bold;
  color: #ff6a00;
  margin: 0 0 8px;
}
.desc {
  font-size: 13px;
  color: #555;
  flex-grow: 1;
}
.btn {
  display: inline-block;
  background: #ff6a00;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  margin-top: 10px;
  text-decoration: none;
  text-align: center;
  transition: background 0.3s;
}
.btn:hover {
  background: #e65c00;
}
.load-more-btn {
  display: block;
  margin: 30px auto 0;
  padding: 12px 30px;
  background: #222;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.3s;
}
.load-more-btn:hover {
  background: #555;
}
.empty-state {
  text-align: center;
  font-size: 18px;
  color: #777;
  margin-top: 50px;
}

@media screen and (max-width: 768px) {
  .product-list-page { padding: 20px 15px; }
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }
  .img-wrapper { height: 180px; }
  .product-info h3 { font-size: 15px; }
  h1 { font-size: 22px; }
}

@media screen and (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
  .img-wrapper { height: 220px; }
}
</style>
