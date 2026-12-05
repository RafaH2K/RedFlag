const clientMQTT = require("../src/mqttClient");
const connectDB = require("../db/database");

// Función para obtener historial
const historial = async (req, res) => {
  try {
    const db = await connectDB();
    const collection = db.collection("sensoresDatos");
    const datos = await collection.find({}).sort({ timestamp: -1 }).toArray();
    res.json(datos);
  } catch (error) {
    console.error("Error al obtener historial:", error);
    res.status(500).json({ error: "Error al obtener historial" });
  }
};

// Manejo del cliente MQTT para ir guardando mensajes en la DB
clientMQTT.on("message", async (topic, message) => {
  try {
    const payload = JSON.parse(message.toString());
    const db = await connectDB();
    const collection = db.collection("sensoresDatos");

    const nuevoRegistro = {
      topic,
      payload,
      timestamp: new Date(),
    };

    await collection.insertOne(nuevoRegistro);

    console.log("Mensaje guardado en MongoDB:", nuevoRegistro);
  } catch (error) {
    console.error("Error al manejar mensaje MQTT:", error);
  }
});

module.exports = { historial };
