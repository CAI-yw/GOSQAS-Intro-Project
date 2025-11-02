<template>
  <div class="page-container">
    <div class="card wide">
      <div class="header">
        <h1>Retrieve & Display</h1>
        <NuxtLink to="/" class="btn-secondary">Back</NuxtLink>
      </div>

      <!-- search-bar -->
      <form @submit.prevent="handleSearch" class="search-bar">
        <input
          type="text"
          placeholder="Search by name (optional)"
          v-model.trim="queryName"
        />
        <button type="submit" class="btn">Search</button>
        <button type="button" class="btn ghost" @click="loadAll">
          Load All
        </button>
      </form>

      <!--status -->
      <p v-if="loading" class="status-msg">Loading...</p>
      <p v-if="errorMsg" class="status-msg error">{{ errorMsg }}</p>
      <p
        v-if="!loading && !errorMsg && rows.length === 0"
        class="status-msg dim"
      >
        No data found.
      </p>

      <!-- result -->
      <div v-if="rows.length" class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Date of Birth</th>
              <th>Sex</th>
              <th>Address</th>
              <th>Phone</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(r, idx) in rows" :key="idx">
              <td>{{ r.name }}</td>
              <td>{{ formatDate(r.date_of_birth) }}</td>
              <td>{{ r.sex }}</td>
              <td class="truncate">{{ r.address }}</td>
              <td>{{ r.phone_number }}</td>
              <td>{{ formatDateTime(r.updatedAt || r.timestamp) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import {
  retrieveUserByName,
  retrieveAllUsers,
} from "~/services/azuriteFunctions";

export default {
  data() {
    return {
      queryName: "",
      rows: [],
      loading: false,
      errorMsg: "",
    };
  },
  methods: {
    async handleSearch() {
      this.loading = true;
      this.errorMsg = "";
      try {
        const name = this.queryName || "";
        const res = await retrieveUserByName(name);
        this.rows = Array.isArray(res) ? res : res ? [res] : [];
      } catch (e) {
        this.errorMsg = "Failed to retrieve data.";
        console.error(e);
      } finally {
        this.loading = false;
      }
    },
    async loadAll() {
      this.loading = true;
      this.errorMsg = "";
      try {
        const res = await retrieveAllUsers();
        this.rows = Array.isArray(res) ? res : [];
      } catch (e) {
        this.errorMsg = "Failed to load all data.";
        console.error(e);
      } finally {
        this.loading = false;
      }
    },
    formatDate(v) {
      if (!v) return "";
      try {
        const d = new Date(v);
        return isNaN(d) ? v : d.toISOString().slice(0, 10);
      } catch {
        return v;
      }
    },
    formatDateTime(v) {
      if (!v) return "";
      try {
        const d = new Date(v);
        return isNaN(d) ? v : d.toLocaleString();
      } catch {
        return v;
      }
    },
  },
  mounted() {
    this.loadAll();
  },
};
</script>

<style scoped>
.page-container {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: 100vh;
  background: #111827;
  padding: 40px 20px;
}
.card {
  width: 420px;
}
.card.wide {
  width: 920px;
  max-width: 100%;
}
.card {
  background: #1f2937;
  padding: 24px 24px 28px;
  border-radius: 16px;
  color: #fff;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
h1 {
  margin: 0;
}

.search-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
}
.search-bar input {
  flex: 1;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #374151;
  background: #111827;
  color: white;
  outline: none;
}
.search-bar input:focus {
  border-color: #3b82f6;
}

.btn {
  padding: 10px 14px;
  border-radius: 10px;
  background: #3b82f6;
  color: #fff;
  font-weight: 500;
  cursor: pointer;
  transition: 0.2s ease;
  border: none;
}
.btn:hover {
  background: #2563eb;
  transform: translateY(-1px);
}
.btn.ghost {
  background: transparent;
  border: 1px solid #6b7280;
  color: #e5e7eb;
}
.btn.ghost:hover {
  border-color: #9ca3af;
}

.btn-secondary {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #3b82f6;
  color: #3b82f6;
  text-decoration: none;
  transition: 0.2s;
}
.btn-secondary:hover {
  background: #3b82f6;
  color: #fff;
}

.status-msg {
  margin: 8px 0 12px;
  font-size: 14px;
  color: #4ade80;
}
.status-msg.error {
  color: #fca5a5;
}
.status-msg.dim {
  color: #9ca3af;
}

.table-wrap {
  width: 100%;
  overflow: auto;
  border-radius: 12px;
  border: 1px solid #374151;
}
table {
  width: 100%;
  border-collapse: collapse;
}
thead {
  background: #111827;
}
th,
td {
  padding: 10px 12px;
  text-align: left;
  border-bottom: 1px solid #374151;
  white-space: nowrap;
}
.truncate {
  max-width: 380px;
  overflow: hidden;
  text-overflow: ellipsis;
}
@media (max-width: 720px) {
  .truncate {
    max-width: 180px;
  }
}
</style>
