<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
export default {
  name: "AppRoot"
};
</script>

<style>
*, *::before, *::after {
  box-sizing: border-box;
}
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}
img {
  max-width: 100%;
}
</style>
