import express, { type Express, type Request, type Response, type NextFunction } from 'express';
import cookieParser from "cookie-parser";
import cors from "cors";

import authRoutes from "./modules/auth/routes/auth.ts"
import orderRoute from "./modules/orders/routes/order.ts"

const app: Express = express();

// parse requests with a Content-Type of application/json
app.use(express.json());
// parse requests with a Content-Type of application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));
// parse cookies
app.use(cookieParser())
// cors
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
}));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoute);

// Error handling middleware 
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
});

export default app;