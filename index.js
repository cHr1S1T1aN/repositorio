// importa os express
const servidorPiaget = require('express')
//copia segura do express
const APIPIAGET = servidorPiaget()

APIPIAGET.get('/HOLLOWKNIGHT',(req,res)=>{
    res.send("GUARANA<br> minecraft")
})

APIPIAGET.listen(7999,()=>{
    console.log("Server On")
})