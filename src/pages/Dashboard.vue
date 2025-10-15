<template>
  <div class="dashboard-wrapper">
    <div class="dashboard-header">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="🔍 Buscar"
        class="search-input"
      />
    <router-link to="/new-order" class="action-button">➕ Agregar Orden</router-link>
    </div>

    <h2>📋 Órdenes Registradas</h2>
    <table>
      <thead>
        <tr>
          <th>Usuario</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Dirección</th>
          <th>País</th>
          <th>Estado</th>
          <th>CP</th>
          <th>Total</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in filteredOrders" :key="order.userName">
          <td>{{ order.userName }}</td>
          <td>{{ order.firstName }} {{ order.lastName }}</td>
          <td>{{ order.emailAddress }}</td>
          <td>{{ order.addressLine }}</td>
          <td>{{ order.country }}</td>
          <td>{{ order.state }}</td>
          <td>{{ order.zipCode }}</td>
          <td>${{ order.totalPrice.toFixed(2) }}</td>
          <td>
            <button @click="editOrder(order)" class="table-button">✏️</button>
            <button @click="deleteOrder(order.userName)" class="table-button danger">
              🗑️
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { getAllOrders, deleteOrder } from '../api/ordering-api';

export default {
  data() {
    return {
      orders: [],
      searchQuery: ''
    };
  },
  computed: {
    filteredOrders() {
      const q = this.searchQuery.toLowerCase();
      return this.orders.filter((o) =>
        [o.userName, o.firstName, o.lastName, o.emailAddress]
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }
  },
  methods: {
    async fetchOrders() {
      try {
        const res = await getAllOrders();
        this.orders = res.data;
      } catch (err) {
        console.error(err);
        alert('Error al obtener órdenes');
      }
    },
    async deleteOrder(userName) {
      if (!confirm(`¿Eliminar la orden del usuario "${userName}"?`)) return;
      try {
        await deleteOrder({ userName });
        this.fetchOrders();
      } catch (err) {
        console.error(err);
        alert('Error al eliminar orden');
      }
    },
   editOrder(order) {
  this.$router.push({
    path: `/order-update/${order.id}/${order.userName}`
  });
}
  },
  mounted() {
    this.fetchOrders();
  }
};
</script>
<style scoped>
.dashboard-wrapper {
  padding: 2rem;
  max-width: 1200px;
  margin: auto;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.search-input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 0.95rem;
  width: 220px;
}

.action-button {
  padding: 0.6rem 1rem;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}

.action-button:hover {
  background-color: #218838;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.05);
  font-size: 0.9rem;
}

th, td {
  padding: 0.6rem;
  border-bottom: 1px solid #ddd;
  text-align: left;
}

.table-button {
  margin-right: 0.3rem;
  padding: 0.3rem 0.5rem;
  border: none;
  border-radius: 4px;
  background-color: #007bff;
  color: white;
  cursor: pointer;
  font-size: 0.85rem;
}

.table-button.danger {
  background-color: #dc3545;
}

.table-button:hover {
  opacity: 0.9;
}
</style>