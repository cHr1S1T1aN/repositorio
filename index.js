const express = require('express')
const path = require('path')
const app = express()

// Rota para servir o HTML corretamente
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'atividadeAfonso2', 'index.html'))
})

// Rota da API
app.get('/minecraft/:escolha', (req, res) => {
    const escolha = req.query.mensagem
    res.send(`seu bloco é ${escolha}`)
})

app.listen(3000, () => {
    console.log("Server On")
})