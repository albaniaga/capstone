<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Source+Sans+3:wght@300;400;500;600&display=swap');

:root {
  --msu-green: #1B5E20;
  --msu-green-mid: #2E7D32;
  --msu-green-light: #4CAF50;
  --msu-gold: #F9A825;
  --msu-gold-light: #FDD835;
  --msu-white: #FAFAFA;
  --msu-gray: #F4F6F4;
  --msu-gray-dark: #616161;
  --msu-text: #1A1A1A;
  --shadow-sm: 0 2px 8px rgba(27,94,32,0.10);
  --shadow-md: 0 4px 20px rgba(27,94,32,0.15);
  --shadow-lg: 0 8px 40px rgba(27,94,32,0.18);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Source Sans 3', sans-serif;
  background: var(--msu-gray);
  color: var(--msu-text);
}

h1, h2, h3 {
  font-family: 'Playfair Display', serif;
}
</style>