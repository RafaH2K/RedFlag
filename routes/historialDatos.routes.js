const { Router } = require("express");
const router = Router();
const { historial } = require("../controllers/historialDatos.controllers");

router.get("/", historial);

module.exports = router;
