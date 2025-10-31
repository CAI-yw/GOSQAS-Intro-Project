<template>
  <div class="container">
    <div class="card">
      <h1>Welcome</h1>
      <NuxtLink class="btn" to="/upload/upload-page">Upload</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 24px;
  background: #111827;
}

.card {
  background: #1f2937;
  padding: 32px;
  border-radius: 16px;
  text-align: center;
  width: 380px;
  color: #fff;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
}

h1 {
  margin-bottom: 12px;
  font-size: 28px;
}

.subtitle {
  margin-bottom: 24px;
  opacity: 0.8;
}

.btn {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 10px;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: 0.2s ease;
}

.btn:hover {
  background: #2563eb;
  transform: translateY(-2px);
}
</style>
