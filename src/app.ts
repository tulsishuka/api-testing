import express from "express";
import routes from "./routes";
import { globalErrorHandler } from "./middleware/error.middleware";

import productRoutes from "./routes/product.route";

const app = express();

app.use(express.json());
app.use("/api/products", productRoutes);

app.use("/api", routes);

app.use(globalErrorHandler);

export default app;