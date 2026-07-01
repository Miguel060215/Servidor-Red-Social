const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors()); //para que mi companero use la api desde su laptop en la misma red de la uni, sino me da error de cors

const PORT = 3000;
const API_URL = "https://jsonplaceholder.typicode.com"

app.get('/usuarios', async (req, res) => {
    try{
        const response = await axios.get(`${API_URL}/users`);
        console.log("usuarios obtenidos: ", response.data.length);
        res.json(response.data);
    }catch(error){
        res.status(500).json({error:"Error al obtener usuarios"});
    }
});

app.get('/publicaciones', async (req, res) => {
    try{
        const response = await axios.get(`${API_URL}/posts`);
        console.log("publicaciones obtenidas: ", response.data.length);
        res.json(response.data)
    }catch(error){
        res.status(500).json({error:"Error al obtener las publicaciones"});
    }
});

app.get('/publicaciones/:id', async (req, res) =>{
    try{
        const { id } = req.params;
        const { data } = await axios.get(`${API_URL}/posts/${id}`);
        res.json(data);
    }catch(error){
        res.status(500).json({error:"Error al obtener las publicaciones por Id"});
    }
});

app.get('/comentarios/:postId', async (req, res) => {
    try{
        const { postId } = req.params;
        console.log("id de publicacion recibido: ",postId);
        const { data } = await axios.get(`${API_URL}/comments?postId=${postId}`);
        console.log("comentarios obtenidos: ", data.length);
        res.json(data);
    }catch(error){
        res.status(500).json({error:"Error al obtener los comentarios"});
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});

//10.3.19.208. ip de mi lap en la red de la uni
//192.168.1.73 la de mi casita



//para llegar a mi carpeta desde la terminal de mi lap uso cd C:\Users\migue\OneDrive\Escritorio\     y      cd "UNIVERSIDAD DSM 51\Aplicaciones Web orientadas a servicios\Unidad 2\servidor-redes-sociales"
//ahi arranco el servidor
