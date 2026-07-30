import express from "express";

const app = express();

app.get("/Conciertos", (req,res) =>{
    res.send("Aqui se mostraran los datos de conciertos")
})

app.listen(4000, ()=>{
    console.log("Escuchando al servidor")
})

