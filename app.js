const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('<div style="height: 80vw; width: 80vw; background-color: gray;"><h1 style="color: aquamarine;"> Server del mio blog.</h1></div>')
})

app.get('/bacheca', (req, res) => {
    const contenutobacheca = [
        {
            title: "",
            content: "",
            image: "",
            tags: ['']
        },
        {
            title: "nenno",
            content: "",
            image: "",
            tags: ['']
        },
        {
            title: "nenno",
            content: "",
            image: "",
            tags: ['']
        },
        {
            title: "nenno",
            content: "",
            image: "",
            tags: ['']
        },
        {
            title: "nenno",
            content: "",
            image: "",
            tags: ['']
        },
    ]

    res.json(contenutobacheca);

})

app.listen(port, () => {
    console.log(`Example app listening on port: ${port}`);
})