import express from 'express'
import fs from 'fs/promises'
const app = express()
const PORT = 3000

app.use(express.urlencoded({ extended: true }))




app.post('/add-task', async (req, res) => {
    try {
        const response = req.body
        const tasks = await fs.readFile('./DB/data.json')
        const data = JSON.parse(tasks)
        data.push(response)
        await fs.writeFile('./DB/data.json', JSON.stringify(data))
        res.send("task added");
    } catch (err) {
        console.log(err);
    }
})
app.get('/tasks', async (req, res) => {
    const data = await fs.readFile('./DB/data.json', ("utf-8"))
    res.send(data)
})


app.listen(PORT, () => {
    console.log(`server run on http://localhost:${PORT}`);
})