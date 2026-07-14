const db = require("../config/bd");



const listarPacientes = async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM pacientes");
        res.json(resultado.rows);


    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error del servidor"
        });
    }
}

const pacientesbyId = async (req, res) => {
    try {

        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({
                mensaje: "El ID debe ser un número"
            });
        }

        if (isNaN(id)) {
            return res.status(400).json({
                mensaje: "El ID debe ser un número"
            });
        }

        if (Number(id) <= 0) {
            return res.status(400).json({
                mensaje: "El ID debe ser un número positivo"
            });
        }

        const resultado = await db.query("SELECT * FROM pacientes WHERE paciente_id = $1", [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Paciente no encontrado"
            });
        }
        res.json(resultado.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error del servidor"
        });
    }
}

const crearPaciente = async (req, res) => {
    try {
        const { tipo_documento,
            documento,
            nombre_completo,
            fecha_nacimiento,
            genero,
            telefono,
            correo,
            eps_codigo,
            eps_nombre,
            ciudad,
            prioridad,
            estado,

        } = req.body;

        if (!tipo_documento || !documento || !nombre_completo || !fecha_nacimiento || !genero || !telefono || !eps_codigo || !eps_nombre || !prioridad || !estado) {
            return res.status(400).json({
                mensaje: "Todos los campos son requeridos"
            });
        }

        if (Number(telefono) <= 0) {
            return res.status(400).json({
                mensaje: "El teléfono debe ser un número positivo"
            });
        }

        if (fecha_nacimiento > new Date()) {
            return res.status(400).json({
                mensaje: "La fecha de nacimiento no puede ser mayor a la fecha actual"
            });
        }

        const resultado = await db.query(
            "INSERT INTO pacientes (tipo_documento, documento, nombre_completo, fecha_nacimiento, genero, telefono, correo, eps_codigo, eps_nombre, ciudad, prioridad, estado) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *",
            [tipo_documento, documento, nombre_completo, fecha_nacimiento, genero, telefono, correo, eps_codigo, eps_nombre, ciudad, prioridad, estado]
        );

        res.status(201).json({
            mensaje: "Paciente creado exitosamente",
            paciente: resultado.rows[0]
        });



    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al crear el paciente"
        });
    }
}

const actualizarPaciente = async (req, res) => {
    try {

        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({
                mensaje: "El ID debe ser un número"
            });
        }

        const { tipo_documento,
            documento,
            nombre_completo,
            fecha_nacimiento,
            genero,
            telefono,
            correo,
            eps_codigo,
            eps_nombre,
            ciudad,
            prioridad,
            estado,

        } = req.body;

        if (!tipo_documento || !documento || !nombre_completo || !fecha_nacimiento || !genero || !telefono || !eps_codigo || !eps_nombre || !prioridad || !estado) {
            return res.status(400).json({
                mensaje: "Todos los campos son requeridos"
            });
        }

        if (Number(telefono) <= 0) {
            return res.status(400).json({
                mensaje: "El teléfono debe ser un número positivo"
            });
        }

        if (fecha_nacimiento > new Date()) {
            return res.status(400).json({
                mensaje: "La fecha de nacimiento no puede ser mayor a la fecha actual"
            });
        }

        const resultado = await db.query(
            "UPDATE pacientes SET tipo_documento = $1, documento = $2, nombre_completo = $3, fecha_nacimiento = $4, genero = $5, telefono = $6, correo = $7, eps_codigo = $8, eps_nombre = $9, ciudad = $10, prioridad = $11, estado = $12 WHERE paciente_id = $13 RETURNING *",
            [tipo_documento, documento, nombre_completo, fecha_nacimiento, genero, telefono, correo, eps_codigo, eps_nombre, ciudad, prioridad, estado, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Paciente no encontrado"
            });
        }

        res.json({
            mensaje: "Paciente actualizado exitosamente",
            paciente: resultado.rows[0]
        });



    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al actualizar al paciente"
        });
    }
}

const eliminarPaciente = async (req, res) => {

    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({
                mensaje: "El ID debe ser un número"
            });
        }

        const resultado = await db.query("DELETE FROM pacientes WHERE paciente_id = $1 RETURNING *", [id]);

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Paciente no encontrado"
            });
        }

        res.json({
            mensaje: "Paciente eliminado exitosamente",
            paciente: resultado.rows[0]
        });


    } catch (error) {
        console.error(error);
        res.status(500).json({
            mensaje: "Error al eliminar al paciente"
        });
    }
}

module.exports = {
    listarPacientes,
    crearPaciente,
    pacientesbyId,
    actualizarPaciente,
    eliminarPaciente
};

