require('dotenv').config()

const app = require('./src/app')
const mongoose = require('mongoose')

const PORT = process.env.PORT || 8000
const MONGO_URI = process.env.MONGO_URI

const startServer = async () => {
    try {
        // Validate environment variables
        if (!MONGO_URI) {
            throw new Error('MONGO_URI is missing in .env file')
        }

        // Connect MongoDB
        await mongoose.connect(MONGO_URI)

        console.log('MongoDB connected successfully')

        // Start Express server
        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })

        // Graceful shutdown
        const shutdown = async (signal) => {
            console.log(`${signal} received. Shutting down...`)

            server.close(async () => {
                try {
                    await mongoose.connection.close()
                    console.log('MongoDB connection closed')
                    process.exit(0)
                } catch (error) {
                    console.error('Shutdown error:', error)
                    process.exit(1)
                }
            })

            process.on('SIGINT', () => shutdown('SIGINT'))
            process.on('SIGTERM', () => shutdown('SIGTERM'))
        }
    } catch (error) {
        console.error('Server startup failed:', error.message)
        process.exit(1)
    }
}

startServer()
