<template>
  <div class="cart-page">
    <h1>Your Cart</h1>

    <div v-if="cart && cart.products.length > 0">
      <div class="cart-grid">
        <div v-for="item in cart.products" :key="item.product._id" class="cart-item">
          <img :src="getProductImage(item.product)" />
          <div class="info">
            <h3>{{ item.product.name }}</h3>
            <p>$ {{ item.product.price }} x {{ item.quantity }}</p>
            <input type="number" v-model.number="item.quantity" min="1" @change="updateQuantity(item)" />
            <button class="remove-btn" @click="removeItem(item)">Remove</button>
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <h3>Total: $ {{ totalPrice }}</h3>
        <router-link to="/checkout" class="btn">Proceed to Checkout</router-link>
      </div>
    </div>

    <p v-else>Your cart is empty.</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "CartPage",
  data() {
    return {
      cart: null
    };
  },
  computed: {
    totalPrice() {
      if (!this.cart) return 0;
      return this.cart.products
        .reduce((acc, item) => acc + item.product.price * item.quantity, 0)
        .toFixed(2);
    }
  },
  mounted() {
    this.loadCart();
  },
  methods: {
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
      })
      .catch(err => console.error(err));
    },
    updateQuantity(item) {
      const token = localStorage.getItem("token");
      if (!token) return;

      axios.post(
        "http://localhost:5000/api/cart",
        { productId: item.product._id, quantity: item.quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => this.loadCart())
      .catch(err => console.error(err));
    },
    removeItem(item) {
      const token = localStorage.getItem("token");
      if (!token) return;

      axios.delete(`http://localhost:5000/api/cart/${item.product._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(() => this.loadCart())
      .catch(err => console.error(err));
    }
  }
};
</script>

<style>
.cart-page {
  padding: 30px 20px;
  font-family: Arial, sans-serif;
}

.cart-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cart-item {
  display: flex;
  gap: 20px;
  align-items: center;
  background: #fff;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.cart-item img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
}

.cart-item .info {
  flex: 1;
}

.cart-item .info input {
  width: 60px;
  padding: 5px;
  margin-top: 5px;
}

.cart-item .info .remove-btn {
  background: red;
  color: white;
  border: none;
  padding: 5px 10px;
  margin-top: 5px;
  border-radius: 5px;
  cursor: pointer;
}

.cart-summary {
  margin-top: 30px;
  text-align: right;
}

.btn {
  background: #ff6a00;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  text-decoration: none;
  margin-top: 10px;
}

@media screen and (max-width: 600px) {
  .cart-item {
    flex-direction: column;
    align-items: flex-start;
  }
  .cart-item img {
    width: 100%;
    height: auto;
  }
  .cart-summary {
    text-align: left;
  }
}
</style>
