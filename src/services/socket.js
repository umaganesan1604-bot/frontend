import {io} from "socket.io-client";

//connect react to backend "http://localhost:5000"
const socket =io(import.meta.env.VITE_SOCKET_URL,{
    withCredentials:true,
    autoConnect:false
});

export default socket;