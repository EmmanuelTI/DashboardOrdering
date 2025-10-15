  import axios from 'axios';

  const API_URL = 'http://localhost:5000/api/v1/Order';

  export const createOrder = (orderData) =>
    axios.post(API_URL, orderData); 
  export const updateOrder = (orderData) =>
    axios.put(API_URL, orderData);

  export const deleteOrder = ({ id = null, userName = null }) =>
    axios.delete(`${API_URL}/delete`, {
      params: { id, userName }
    });

  export const getOrderByUserName = (userName) =>
    axios.get(`${API_URL}/${encodeURIComponent(userName)}`); 


  export const getAllOrders = () =>
    axios.get(API_URL); 



  const APILogin_URL = 'http://localhost:8081/api/v1/Auth';

  export const apiLogin = ({ identificador, contrasenaUsuario }) =>
  axios.post(`${APILogin_URL}/login`, {
    identificador,
    contrasenaUsuario
  });
