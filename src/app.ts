require('dotenv').config();
import express from 'express';
import { AppDataSource } from './database/database';
import routes from './routes/index';
import { setupSwagger } from "./docs/swagger";

const app = express();
app.use(express.json());

setupSwagger(app);

app.use("/api", routes);

const PORT = process.env.API_PORT || 8080;

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected");
    app.listen(8080, "0.0.0.0", () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📚 Documentation: http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((error) => {
    console.error("❌ Database connection error:", error)
  });
