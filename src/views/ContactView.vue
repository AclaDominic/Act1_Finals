<template>
  <div class="contact">
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <h1 class="text-center mb-5">Contact Me</h1>
          <div
            v-if="showSuccess"
            class="alert alert-success alert-dismissible fade show"
            role="alert"
          >
            <strong>Success!</strong> Your message has been sent (pseudo send).
            <button
              type="button"
              class="btn-close"
              @click="showSuccess = false"
              aria-label="Close"
            ></button>
          </div>
          <form @submit.prevent="handleSubmit" class="card shadow">
            <div class="card-body p-4">
              <div class="mb-3">
                <label for="email" class="form-label">Email Address</label>
                <input
                  type="email"
                  class="form-control"
                  :class="{ 'is-invalid': errors.email }"
                  id="email"
                  v-model="form.email"
                  placeholder="your.email@example.com"
                  required
                />
                <div v-if="errors.email" class="invalid-feedback">
                  {{ errors.email }}
                </div>
              </div>
              <div class="mb-3">
                <label for="message" class="form-label">Message</label>
                <textarea
                  class="form-control"
                  :class="{ 'is-invalid': errors.message }"
                  id="message"
                  v-model="form.message"
                  rows="6"
                  placeholder="Enter your message here..."
                  required
                ></textarea>
                <div v-if="errors.message" class="invalid-feedback">
                  {{ errors.message }}
                </div>
              </div>
              <div class="d-grid">
                <button type="submit" class="btn btn-primary btn-lg">
                  Send Message
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactView',
  data() {
    return {
      form: {
        email: '',
        message: ''
      },
      errors: {},
      showSuccess: false
    }
  },
  methods: {
    validateForm() {
      this.errors = {}
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!this.form.email) {
        this.errors.email = 'Email is required'
      } else if (!emailRegex.test(this.form.email)) {
        this.errors.email = 'Please enter a valid email address'
      }
      
      // Message validation
      if (!this.form.message.trim()) {
        this.errors.message = 'Message is required'
      } else if (this.form.message.trim().length < 10) {
        this.errors.message = 'Message must be at least 10 characters long'
      }
      
      return Object.keys(this.errors).length === 0
    },
    handleSubmit() {
      if (this.validateForm()) {
        // Pseudo send - simulate sending
        console.log('Pseudo sending message:', {
          email: this.form.email,
          message: this.form.message
        })
        
        // Show success message
        this.showSuccess = true
        
        // Reset form
        this.form.email = ''
        this.form.message = ''
        this.errors = {}
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          this.showSuccess = false
        }, 5000)
      }
    }
  }
}
</script>

<style scoped>
.contact {
  min-height: calc(100vh - 56px);
}

.card {
  border: none;
}

.form-label {
  font-weight: 500;
  margin-bottom: 0.5rem;
}
</style>

