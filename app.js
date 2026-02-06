const express = require('express')
const app = express()
const port = 3000

app.use(express.static('public'))

app.get('/', (req, res) => {
    res.send('<div style="height: 80vw; width: 80vw; background-color: gray;"><h1 style="color: aquamarine;"> Server del mio blog.</h1></div>')
})

app.get('/bacheca', (req, res) => {
    const contenutobacheca = [
        {
            title: "Ciambellone",
            content: "Dolorem, similique reiciendis! Doloremque rerum voluptate",
            image: "/images/ciambellone.jpeg",
            tags: ['']
        },
        {
            title: "Cracker alla barbabietola",
            content: "Sint maxime laudantium aspernatur facilis. Consequatur, ex.",
            image: "/images/cracker_barbabietola.jpeg",
            tags: ['']
        },
        {
            title: "Pane fritto dolce",
            content: "in quos aliquam magnam esse saepe velit qui quam!",
            image: "/images/pane_fritto_dolce.jpeg",
            tags: ['']
        },
        {
            title: "Pasta alla barbabietola",
            content: "Dolorem, similique reiciendis! Doloremque rerum voluptate",
            image: "/images/pasta_barbabietola.jpeg",
            tags: ['']
        },
        {
            title: "Torta paesana",
            content: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            image: "/images/torta_paesana.jpeg",
            tags: ['']
        },
    ]

    res.json(contenutobacheca);

})

app.listen(port, () => {
    console.log(`Example app listening on port: ${port}`);
})