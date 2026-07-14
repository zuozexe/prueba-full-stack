// const db = require("../config/bd");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");

// const login = async (req, res) => {
//     try {
//         const { usuario, password } = req.body;

//         if (!usuario || !password) {
//             return res.status(400).json({
//                 mensaje: "Usuario y contraseña son requeridos"
//             });
//         }

//         const resultado = await db.query(
//             "SELECT id, usuario, nombre, password_demo FROM usuarios WHERE usuario = $1",
//             [usuario]
//         );

//         if (resultado.rows.length === 0) {
//             return res.status(404).json({
//                 mensaje: "Usuario no registrado"
//             });
//         }

//         const usuarioDB = resultado.rows[0];
//         const valido = await bcrypt.compare(password, usuarioDB.password_demo);

//         if (!valido) {
//             return res.status(401).json({
//                 mensaje: "Contraseña incorrecta"
//             });
//         }

//         const token = jwt.sign(
//             {
//                 id: usuarioDB.id,
//                 usuario: usuarioDB.usuario
//             },
//             process.env.JWT_SECRET,
//             {
//                 expiresIn: "1h"
//             }
//         );

//         res.json({
//             mensaje: "Inicio de sesión exitoso",
//             token,
//             usuario: {
//                 id: usuarioDB.id,
//                 nombre: usuarioDB.nombre,
//                 usuario: usuarioDB.usuario
//             }
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             mensaje: "Error del servidor"
//         });
//     }
// };

// module.exports = {
//     login
// };