import express from "express";
import routes from "./routes";
import { globalErrorHandler } from "./middleware/error.middleware";
import authRoutes from "./routes/auth.route";

const app = express();

app.use(express.json());

// app.use("/api", routes);
app.use("/api", authRoutes);

app.use(globalErrorHandler);

export default app;
