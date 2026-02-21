
import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from "./config/database.config";
import { seedAdmin } from "./config/seedAdmin";

const startServer = async () => {
  await connectDB();      
  await seedAdmin();       

  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
};

startServer();