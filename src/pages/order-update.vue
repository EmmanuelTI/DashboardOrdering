<template>
  <div class="order-form-wrapper">
    <div class="order-form-card">
      <h2>🔄 Actualizar Orden</h2>
      <form @submit.prevent="submitUpdate" class="order-form">
        <fieldset>
          <legend>🧑 Información del Usuario</legend>
          <div class="form-group">
            <input v-model="order.userName" placeholder="Usuario" required />
            <input
              v-model.number="order.totalPrice"
              type="number"
              placeholder="Total Precio"
              required
              min="0.01"
              step="0.01"
            />
          </div>
        </fieldset>

        <fieldset>
          <legend>📦 Datos de Envío</legend>
          <div class="form-group">
            <input v-model="order.firstName" placeholder="Nombre" required />
            <input v-model="order.lastName" placeholder="Apellido" required />
            <input v-model="order.emailAddress" type="email" placeholder="Correo" required />
            <input v-model="order.addressLine" placeholder="Dirección" required />
            <input v-model="order.country" placeholder="País" required />
            <input v-model="order.state" placeholder="Estado" required />
            <input v-model="order.zipCode" placeholder="Código Postal" required />
          </div>
        </fieldset>

        <fieldset>
          <legend>💳 Información de Pago</legend>
          <div class="form-group">
            <input v-model="order.cardName" placeholder="Nombre Tarjeta" required />
            <input
              v-model="order.cardNumber"
              placeholder="Número Tarjeta (XXXX XXXX XXXX XXXX)"
              required
              maxlength="19"
              @input="formatCardNumber"
            />
            <input
              v-model="order.expiration"
              placeholder="Expiración (MM/YY)"
              required
              maxlength="5"
              @input="formatExpiration"
            />
            <input
              v-model="order.cvv"
              placeholder="CVV"
              required
              maxlength="3"
              inputmode="numeric"
              @input="formatCVV"
            />
            <input
              v-model.number="order.paymentMethod"
              type="number"
              placeholder="Método de Pago"
              required
              min="1"
            />
          </div>
        </fieldset>

        <button type="submit" class="submit-button">💾 Actualizar Orden</button>
      </form>
    </div>
  </div>
</template>

<script>
import { updateOrder, getOrderByUserName } from '../api/ordering-api';

export default {
  data() {
    return {
      order: {
        id: null,
        userName: '',
        totalPrice: null,
        firstName: '',
        lastName: '',
        emailAddress: '',
        addressLine: '',
        country: '',
        state: '',
        zipCode: '',
        cardName: '',
        cardNumber: '',
        expiration: '',
        cvv: '',
        paymentMethod: null
      }
    };
  },
 async mounted() {
  const id = this.$route.params.id;
  const userName = this.$route.params.userName;

  if (!id || !userName) {
    alert('Faltan parámetros para cargar la orden.');
    return;
  }

  try {
    const res = await getOrderByUserName(userName);
    const match = Array.isArray(res.data)
      ? res.data.find((o) => o.id === parseInt(id))
      : null;

    if (match) {
      this.order = match;
      this.order.paymentMethod = match.payMentMethod;
      console.log('Orden cargada:', this.order);
    } else {
      alert('No se encontró la orden con ese ID para el usuario.');
    }
  } catch (err) {
    console.error(err);
    alert('Error al cargar datos de la orden');
  }
},
  methods: {
    formatCardNumber() {
      this.order.cardNumber = this.order.cardNumber
        .replace(/\D/g, '')
        .slice(0, 16)
        .replace(/(.{4})/g, '$1 ')
        .trim();
    },
    formatExpiration() {
      let val = this.order.expiration.replace(/\D/g, '').slice(0, 4);
      if (val.length >= 3) {
        val = val.slice(0, 2) + '/' + val.slice(2);
      }
      this.order.expiration = val;
    },
    formatCVV() {
      this.order.cvv = this.order.cvv.replace(/\D/g, '').slice(0, 3);
    },
    async submitUpdate() {
      const values = Object.values(this.order);
      const isValid =
        values.every((v) => v !== '' && v !== null) &&
        this.order.cardNumber.replace(/\s/g, '').length === 16 &&
        /^\d{2}\/\d{2}$/.test(this.order.expiration) &&
        /^\d{3}$/.test(this.order.cvv);

      if (!isValid) {
        alert('Por favor completa todos los campos correctamente.');
        return;
      }

     try {
  const res = await updateOrder(this.order);
  alert('Orden actualizada correctamente');
  this.$router.push('/dashboard'); // redirige al listado de órdenes
} catch (err) {
  console.error(err);
  alert('Error al actualizar orden');
}
    }
  }
};
</script>

<style scoped>
.order-form-wrapper {
  width: 100%;
  padding: 2rem;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
}

.order-form-card {
  width: 100%;
  max-width: 1200px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.08);
  padding: 2rem;
}

.order-form-card h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 2rem;
  color: #333;
}

fieldset {
  border: none;
  margin-bottom: 2rem;
}

legend {
  font-weight: bold;
  margin-bottom: 1rem;
  font-size: 1.2rem;
  color: #555;
}

.form-group {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.form-group input {
  flex: 1 1 300px;
  min-width: 200px;
  padding: 0.6rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
}

.submit-button {
  display: block;
  width: 100%;
  padding: 1rem;
  background-color: #007bff;
  color: white;
  font-weight: bold;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.submit-button:hover {
  background-color: #0056b3;
}
</style>