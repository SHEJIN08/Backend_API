import app from "./app";
import { connectMongo, prisma } from "./config/db";
import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectMongo();

  await prisma.$connect();
  console.log("✅ PostgreSQL Connected Successfully via Prisma");

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();
