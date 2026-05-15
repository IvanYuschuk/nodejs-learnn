import express from "express";
import cors from "cors";
import 'dotenv/config';
import { connectMongoDB } from "./db/connectMongoDB.js";
import { logger } from "./middleware/logger.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";
import studentsRoutes from "./routes/studentsRoutes.js";
import { errors } from "celebrate";



const app = express();
const PORT = process.env.PORT ?? 3000;

// Middleware для парсингу JSON
app.use(logger);
app.use(express.json());
app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    origin: '*',
}));


app.use(studentsRoutes);

app.use(notFoundHandler);
// Middleware для обробки помилок
app.use(errors());
app.use(errorHandler);

// підключення до MongoDB
await connectMongoDB();

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});