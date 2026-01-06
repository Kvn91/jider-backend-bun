import connectDb from "./config/dbConnection";
import scenariosRoutes from "./routes/api/scenarios";
import rootRoutes from "./routes/root";
import errorHandler from "./middleware/errorHandler";
import mongoose from "mongoose";

connectDb();
const routes = { ...scenariosRoutes, ...rootRoutes };

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  const server = Bun.serve({
    port: 3500,
    routes: routes,
    development: true,
    error(error) {
      return errorHandler(error);
    },
  });

  console.log(`Listening on ${server.url}`);
});
