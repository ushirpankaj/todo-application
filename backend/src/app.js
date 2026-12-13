const express = require('express')
const errorMiddleware = require('./middleware/errorMiddleware')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const authRoutes = require('./routes/authRoutes')

const app = express()

app.use(express.json())
app.use(cookieParser())

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
    }),
)

app.use('/api/auth', authRoutes)

app.use(errorMiddleware)

module.exports = app
