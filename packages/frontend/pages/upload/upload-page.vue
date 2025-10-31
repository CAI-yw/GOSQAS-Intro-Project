<template>
  <div class="page-container">
    <div class="card">
      <h1>Store Data</h1>

      <NuxtLink to="/" class="btn-secondary">Back</NuxtLink>

      <form @submit.prevent="handleSubmit" class="form">
        <div class="form-group">
          <label for="name">Name</label>
          <input type="text" id="name" v-model="formData.name" required />
        </div>

        <div class="form-group">
          <label for="date_of_birth">Date of Birth</label>
          <input
            type="date"
            id="date_of_birth"
            v-model="formData.date_of_birth"
            required
          />
        </div>

        <div class="form-group">
          <label for="sex">Sex</label>
          <input type="text" id="sex" v-model="formData.sex" required />
        </div>

        <div class="form-group">
          <label for="address">Address</label>
          <input type="text" id="address" v-model="formData.address" required />
        </div>

        <div class="form-group">
          <label for="phone_number">Phone Number</label>
          <input
            type="tel"
            id="phone_number"
            v-model="formData.phone_number"
            required
          />
        </div>

        <button type="submit" class="btn">Store Data</button>
      </form>
      <p v-if="statusMessage" class="status-msg">{{ statusMessage }}</p>
    </div>
  </div>
</template>

<script>
import { storeUserData } from "../services/azuriteFunctions";

export default {
  data() {
    return {
      formData: {
        name: "",
        date_of_birth: "",
        sex: "",
        address: "",
        phone_number: "",
      },
      statusMessage: "",
    };
  },
  methods: {
    async handleSubmit() {
      const result = await storeUserData(this.formData);
      this.statusMessage = result.success
        ? "Data stored successfully!"
        : "Failed to store data.";
    },
  },
};
</script>

<style scoped>
.page-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #111827;
}

.card {
  width: 420px;
  background: #1f2937;
  padding: 32px;
  border-radius: 16px;
  color: white;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
  text-align: center;
}

h1 {
  margin-bottom: 24px;
}

/* form layout */
.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  text-align: left;
}

label {
  margin-bottom: 6px;
  font-size: 14px;
  opacity: 0.85;
}

input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #374151;
  background: #111827;
  color: white;
  outline: none;
}
input:focus {
  border-color: #3b82f6;
}

.btn {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  background: #3b82f6;
  color: white;
  font-weight: 500;
  cursor: pointer;
  transition: 0.2s ease;
  border: none;
}
.btn:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.btn-secondary {
  display: inline-block;
  padding: 10px 16px;
  margin-bottom: 12px;
  border-radius: 8px;
  border: 1px solid #3b82f6;
  color: #3b82f6;
  text-decoration: none;
  cursor: pointer;
  transition: 0.2s ease;
}
.btn-secondary:hover {
  background: #3b82f6;
  color: white;
  transform: translateY(-1px);
}

.status-msg {
  margin-top: 16px;
  font-size: 14px;
  color: #4ade80;
}
</style>
