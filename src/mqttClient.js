const mqtt = require("mqtt");

const options = {
  host: process.env.MQTT_HOST,
  port: Number(process.env.MQTT_PORT),
  protocol: "mqtts", 
  username: process.env.MQTT_USERNAME,
  password: process.env.MQTT_PASSWORD,
  rejectUnauthorized: false 
};

const client = mqtt.connect(options);

client.on("connect", () => {
  console.log("Conectado al broker Mosquitto");

  // Suscribirse a los datos de todos los sensores
  client.subscribe("redFlag/sensores/+/all", (err) => {
    if (!err) console.log("Suscrito a floodguard/sensors/+/all");
  });
});

module.exports = client;
