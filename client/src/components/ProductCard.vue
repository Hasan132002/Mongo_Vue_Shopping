<template>
  <div class="product-card">
    <img :src="product.images[0]" alt="product image" />
    <h3>{{ product.name }}</h3>
    <p>{{ product.description }}</p>
    <p>${{ product.price }}</p>
    <router-link :to="`/product/${product._id}`">View Details</router-link>
  </div>
</template>

<script>
export default {
  props: ["product"],
};
</script>
