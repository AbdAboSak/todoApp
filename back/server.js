import express from 'express'

const app = express()

app.get('/a', (req, res) => {
res.send("this is tes ddd")

})






app.listen(3000, () => {
    console.log("Server is running on port 3000... ");

})