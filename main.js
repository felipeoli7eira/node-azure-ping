import express from "express"

const app = express()

app.use(express.json({}))

app.get("/api/ping", (req, res) => {
    return res.status(200).json({
        err: false,
        message: "pong",
        data: null
    })
})

app.listen(3000, () => {
    console.log("running at :3000")
})
