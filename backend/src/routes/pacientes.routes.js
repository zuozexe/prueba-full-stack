const express = require("express");
const router = express.Router();

const {
    listarPacientes,
    crearPaciente,
    pacientesbyId,
    actualizarPaciente,
    eliminarPaciente
} = require("../controllers/pacientes.controller");

router.get("/", listarPacientes);
router.post("/", crearPaciente);
router.get("/:id", pacientesbyId);
router.put("/:id", actualizarPaciente);
router.delete("/:id", eliminarPaciente);

module.exports = router;