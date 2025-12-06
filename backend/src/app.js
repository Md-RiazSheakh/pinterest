const express = require("express")
const app = express()
const cookieParser = require("cookie-parser")
const cors = require("cors")
const userRoute = require("./routes/user.route")
const fileUpload = require("express-fileupload")

app.use(fileUpload({
    useTempFiles:true
}))

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true
}))

app.use(express.json())
app.use(cookieParser())

app.get("/", (req, res) => {
    res.send("hello world")
})

app.use("/api/user", userRoute)

module.exports = app