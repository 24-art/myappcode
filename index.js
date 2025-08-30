const express = require("express");
const app = express();
const port = 3127;
app.use(express.json());

app.get("/welcome", (req,res) => {

    return res.send("Bienvenido al curso de app distribuidas");
});

// datos de vuelos
let vuelos_latam = [
    {id: 1, origen :"gye", destino: "panama", fecha:"2025-08-31"},
    {id: 2, origen :"uio", destino: "lima", fecha:"2025-08-25"},
    {id: 3, origen :"gye", destino: "bogota", fecha:"2025-08-30"}
];

app.get("/",(req, res) => {
   return res.json(vuelos_latam);
});

app.post("/crear", (req, res) => {
    let newVuelo =  {
        id: vuelos_latam.length + 1, 
        origen: req.body.origen, 
        destino: req.body.destino, 
        fecha: req.body.fecha
    };
    vuelos_latam.push(newVuelo);
    return res.status(200).json(newVuelo);
    
});

app.get('/servaxios', async (req, res) => {
  const urlApiExterna = 'http://localhost:8091/typeServ'; // URL de ejemplo
  try {
    const tipoServicios = await obtenerDatosAxios(urlApiExterna);
    res.json(tipoServicios); // Envía los datos obtenidos al cliente
  } catch (error) {
    res.status(500).send('Error al obtener datos del servicio externo');
  }
});

async function obtenerDatosAxios(url) {
      try {
        const respuesta = await axios.get(url);
        return respuesta.data; // Los datos JSON están en respuesta.data
      } catch (error) {
        console.error('Error al consumir la API:', error);
        throw error;
      }
    }

    app.listen(port, () => {
    console.log("Servidor listen en http://localhost:"+port);
})

