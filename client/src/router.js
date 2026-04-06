import Vue from "vue";
import Router from "vue-router";

import Home from "./views/Home.vue";
import ProductList from "./views/ProductList.vue";
import ProductDetail from "./views/ProductDetail.vue";
import Cart from "./views/Cart.vue";
import Checkout from "./views/Checkout.vue";

Vue.use(Router);

export default new Router({
  mode: "history",
  routes: [
    { path: "/", component: Home },
    { path: "/products", component: ProductList },
    { path: "/product/:id", component: ProductDetail },
    { path: "/cart", component: Cart },
    { path: "/checkout", component: Checkout }
  ]
});
