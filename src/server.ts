
import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from "./config/database.config";

const startServer = async () => {
  await connectDB();      // must connect first
  await seedAdmin();      // then seed admin

  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
};

startServer();

function seedAdmin() {
  throw new Error("Function not implemented.");
}
