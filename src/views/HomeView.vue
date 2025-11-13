<template>
  <div class="home">
    <div class="container py-5">
      <div class="row align-items-center">
        <div class="col-lg-6">
          <h1 class="display-4 mb-4">Welcome to My Portfolio</h1>
          <p class="lead mb-4">
            Discover my work, learn about me, and get in touch!
          </p>
          <router-link to="/about" class="btn btn-primary btn-lg me-2">
            About Me
          </router-link>
          <router-link to="/gallery" class="btn btn-outline-primary btn-lg">
            View Gallery
          </router-link>
        </div>
        <div class="col-lg-6 text-center">
          <div class="placeholder-image bg-secondary rounded" style="width: 100%; height: 400px; display: flex; align-items: center; justify-content: center;">
            <span class="text-white fs-4">Profile Photo Placeholder</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home {
  min-height: calc(100vh - 56px);
  display: flex;
  align-items: center;
}
</style>

