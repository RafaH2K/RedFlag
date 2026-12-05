const express = require("express");
const morgan = require("morgan");
const app = express();
const cors = require('cors');
app.use(cors()); 
const historial = require("../routes/historialDatos.routes");


app.use(express.json());
app.use(morgan("dev"));

// Montar rutas
app.use("/historialDatos", historial);


app.get("/", (req, res) => {
  res.send(`
    <h1>FloodGuard - Monitor IoT</h1>
  `);
});

module.exports = app;
