const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('<div style="height: 80vw; width: 80vw; background-color: gray;"><h1 style="color: aquamarine;"> Server del mio blog.</h1></div>')
})

app.get('/bacheca', (req, res) => {
    res.json
})

app.listen(port, () => {
    console.log(`Example app listening on port: ${port}`);
})