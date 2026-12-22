
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'

import connectDB from './config/db.js'
import healthRoutes from './routes/healthRoutes.js'
import validateEnv from './utils/validateEnv.js'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5000

app.use(helmet())

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
}))

app.use(express.json({ limit: '10kb' }))

app.use('/api/health', healthRoutes)

app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to BoardLink API',
    })
})

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found',
    })
})
const startServer = async () => {
    validateEnv()

    await connectDB()

    app.listen(PORT, () => {
        console.log(`BoardLink server running on port ${PORT}`)
    })
}

startServer()
