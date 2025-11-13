<template>
  <div class="gallery">
    <div class="container py-5">
      <h1 class="text-center mb-5">Photo Gallery</h1>
      <div class="row g-4">
        <div
          v-for="(image, index) in images"
          :key="index"
          class="col-md-4 col-sm-6"
        >
          <div class="card h-100 shadow-sm">
            <img
              :src="image"
              :alt="`Gallery image ${index + 1}`"
              class="card-img-top"
              style="height: 250px; object-fit: cover;"
              @error="handleImageError"
            />
            <div class="card-body">
              <p class="card-text text-center text-muted">
                Image {{ index + 1 }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GalleryView',
  data() {
    return {
      // Easy to change: Replace these URLs with your image paths
      // Example: import image1 from '@/assets/images/gallery/gallery-1.jpg'
      images: [
        'https://via.placeholder.com/400x250/0066cc/ffffff?text=Gallery+Image+1',
        'https://via.placeholder.com/400x250/009966/ffffff?text=Gallery+Image+2',
        'https://via.placeholder.com/400x250/cc6600/ffffff?text=Gallery+Image+3',
        'https://via.placeholder.com/400x250/9900cc/ffffff?text=Gallery+Image+4',
        'https://via.placeholder.com/400x250/cc0066/ffffff?text=Gallery+Image+5',
        'https://via.placeholder.com/400x250/006699/ffffff?text=Gallery+Image+6'
      ]
    }
  },
  methods: {
    handleImageError(event) {
      // Fallback placeholder if image fails to load
      const index = this.images.indexOf(event.target.src) + 1
      event.target.src = `https://via.placeholder.com/400x250?text=Image+${index}`
    }
  }
}
</script>

<style scoped>
.gallery {
  min-height: calc(100vh - 56px);
}

.card {
  transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
}

.card-img-top {
  cursor: pointer;
}
</style>

