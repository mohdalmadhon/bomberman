import express from 'express';
import cors from 'cors';
import sessionRouter from './routes/sessions.js';
import cookieParser from 'cookie-parser';

const app = express()

app.use(cors())
app.use(express.json())
app.use(cookieParser()) 

app.use('/api/sessions', sessionRouter)

export default app