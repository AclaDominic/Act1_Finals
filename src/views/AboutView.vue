<template>
  <div class="about">
    <div class="container py-5">
      <div class="row">
        <div class="col-lg-4 text-center mb-4">
          <div class="profile-photo-placeholder bg-secondary rounded-circle mx-auto mb-3" 
               style="width: 200px; height: 200px; display: flex; align-items: center; justify-content: center;">
            <span class="text-white">Photo</span>
          </div>
          <h2>Acla, Dominic A.</h2>
          <p class="text-muted">BSIT Student</p>
        </div>
        <div class="col-lg-8">
          <h3 class="mb-4">About Me</h3>
          <p class="lead mb-4">
            Welcome to my personal website! I'm a passionate student who loves to learn new things and explore new opportunities.
          </p>
          <div class="row mb-4">
            <div class="col-md-6">
              <h5>Skills</h5>
              <ul class="list-unstyled">
                <li><i class="bi bi-check-circle me-2"></i>Laravel</li>
                <li><i class="bi bi-check-circle me-2"></i>React</li>
                <li><i class="bi bi-check-circle me-2"></i>Java/CSS</li>
                <li><i class="bi bi-check-circle me-2"></i>Bootstrap</li>
              </ul>
            </div>
            <div class="col-md-6">
              <h5>Education</h5>
              <p>BSIT</p>
              <p class="text-muted">Pamantasan Ng Cabuayo</p>
            </div>
          </div>
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">Experience</h5>
              <p class="card-text">
                I have experience building modern web applications using React and Laravel frameworks. I enjoy solving complex problems and creating
                functional interfaces.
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
  name: 'AboutView'
}
</script>

<style scoped>
.about {
  min-height: calc(100vh - 56px);
}
</style>

