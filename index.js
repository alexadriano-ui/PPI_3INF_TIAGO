const express = require('express')
const path = require('path')
const app = express()

const basePath = path.join(__dirname, 'templates')

app.get('/', (req, res)=>{
    res.sendFile(`${basePath}/home.html`)
})

app.get('/login', (req, res)=>{
    res.sendFile(`${basePath}/login.html`)
})

app.listen(3000, ()=>{
    console.log("Servidor rodando na porta 3000")
})