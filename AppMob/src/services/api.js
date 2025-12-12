import axios from "axios";

// Instância do Axios para conexão com a API REST Spring Boot
const servicoApi = axios.create({
  baseURL: "http://192.168.0.126:8080", // Atualizar com o IPv4 da máquina host
});

export default servicoApi;