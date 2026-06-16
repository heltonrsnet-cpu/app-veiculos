import axios from 'axios';

const api = axios.create({
  baseURL: 'http://10.99.121.131:3000',
});

export default api;