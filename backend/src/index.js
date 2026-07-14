require("dotenv").config();

const express = require("express");
const cors = require("cors");
// const loginRoutes = require("./routes/login.routes");
const pacienteRoutes = require("./routes/pacientes.routes");
// const pool = require("./config/bd");

const app = express();

app.use(cors());
app.use(express.json());
// app.use('/login', loginRoutes);
app.use('/pacientes', pacienteRoutes);


// Ruta de prueba
app.get("/", (req, res) => {
    res.send("Bienvenido a mi API");
});

const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});