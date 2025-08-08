import axios from 'axios';

const ApiConfig = axios.create({
  baseURL: 'http://192.168.43.248:8081',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export default ApiConfig;