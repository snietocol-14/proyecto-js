const express = require('express');
const app = express();
const port = 3000;

//middleware body-parser
app.use(express.json());

app.get("/", (_, res) => {
    res.send("Hola , estamos aprendiendo express con la ficha 3407184");
});

const aprendices = [{
        "nombre": "Sofia",
        "edad": "19",
        "correo": "sofia@gmail.com",
        "foto": "sofia.jpg"
    }, {
        "nombre": "Pepe",
        "edad": "20",
        "correo": "pepe@gmail.com",
        "foto": "pepe.jpg"
    }];

app.get("/aprendices", (req, res) => {
    res.json(aprendices)
});

app.get("/aprendices/:nombre", (req, res) => {
    const nombre = req.params.nombre;
    res.json(aprendices.find(aprendiz => aprendiz.nombre === nombre));
});

app.post("/aprendices", (req, res) => {
    const datosAprendiz = req.body;
    if (datosAprendiz.nombre.length < 3) {
        return res.status(400).json({
            "Error": "El nombre del aprendiz debe tener al menos 3 caracteres"
        });
    }
    else if (datosAprendiz.correo.includes("@")) {
        aprendices.push(datosAprendiz);
        res.status(201);
        res.json({
            "Mensaje": "Aprendiz agregado correctamente",
            "Datos": datosAprendiz
        });
    }
    else {
        res.status(400).json({
            "Error": "El correo del aprendiz no es válido"
        });
    }
});

app.listen(port, () => {
    console.log( `Servidor en funcionamiento en el puerto: ${port} `);
}); 
