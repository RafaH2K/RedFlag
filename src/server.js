require("dotenv").config();
const app = require("./app.js");
let port = 3000;
app.listen(port);
console.log(`Servidor corriendo en el puerto ${port}`);