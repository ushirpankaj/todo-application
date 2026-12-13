const express = require('express')
const errorMiddleware = require('./middleware/errorMiddleware')
const authRoutes = require('./routes/authRoutes')

const app = express()

app.use(express.json())

app.use('/api/auth', authRoutes)

app.use(errorMiddleware)

module.exports = app
