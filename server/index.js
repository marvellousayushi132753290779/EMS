import { config as loadEnv } from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import express from 'express';
import cors from 'cors';
import authRouter from './routes/auth.js'
import departmentRouter from './routes/department.js'
import employeeRouter from './routes/employee.js'
import salaryRouter from './routes/salary.js'
import leaveRouter from './routes/leave.js'
import settingRouter from './routes/setting.js'
import attendanceRouter from './routes/attendance.js'
import connectToDatabase from './db/db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

if (!process.env.VERCEL) {
  loadEnv({ path: path.join(__dirname, '.env') })
}

const app = express()
app.use(cors())
app.use(express.json())
app.use("/uploads", express.static(path.join(__dirname, 'public', 'uploads')))

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'EMS API is running' })
})

app.use('/api', async (req, res, next) => {
  try {
    await connectToDatabase()
    next()
  } catch (err) {
    console.error('Database connection error:', err?.message || err)
    res.status(500).json({ success: false, message: 'Database connection failed' })
  }
})

app.use('/api/auth', authRouter)
app.use('/api/department', departmentRouter)
app.use('/api/employee', employeeRouter)
app.use('/api/salary', salaryRouter)
app.use('/api/leave', leaveRouter)
app.use('/api/attendance', attendanceRouter)
app.use('/api/setting', settingRouter)

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000
  connectToDatabase()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
      })
    })
    .catch((err) => {
      console.error('Failed to connect to MongoDB:', err?.message || err)
      process.exit(1)
    })
}

export default app
