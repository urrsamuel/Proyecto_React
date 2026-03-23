import axios from "axios";

const api= axios.create({
    baseURL: "https://9c8c858b-6fa9-474b-bc44-cbc7fd62a0c7-00-wagxcorra1sa.riker.replit.dev/api", //Aqui escribir la url del api rest full de replit
    headers: {"Content-Type": "application/json"},
    timeout: 15000,
})

export default api 