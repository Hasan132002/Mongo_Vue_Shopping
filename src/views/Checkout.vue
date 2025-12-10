<template>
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

    <!-- Thank You Popup -->
    <transition name="fade">
      <div v-if="showThankYou" class="thank-you-popup">
        🎉 Thank you for placing your order! 🎉
      </div>
    </transition>
  </div>
</template>

<script>
import axios from "axios";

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
      showThankYou: false
    };
  },
  computed: {
    totalPrice() {
      if (!this.cart) return 0;
      return this.cart.products.reduce((acc, item) => acc + item.product.price * item.quantity, 0).toFixed(2);
    }
  },
  mounted() {
    this.loadCart();
  },
  methods: {
    loadCart() {
      const token = localStorage.getItem("token");
      if (!token) return;
      axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => this.cart = res.data)
      .catch(err => console.error(err));
    },
    checkout() {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first!");

axios.post(
  "http://localhost:5000/api/orders/checkout",
  { shipping: this.shipping },
  { headers: { Authorization: `Bearer ${token}` } }
)
.then(() => { // res hata diya
  this.showThankYou = true;
  this.cart.products = [];
  setTimeout(() => {
    this.showThankYou = false;
    this.$router.push("/");
  }, 3000);
})
.catch(err => alert("Checkout failed: " + (err?.response?.data?.message || "Something went wrong")));

    }
  }
};
</script>

<style>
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

/* Thank You Popup */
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

/* Fade animation */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>
