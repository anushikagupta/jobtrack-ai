import { LoginUser, registerUser } from "../controllers/UserController.js";

export const userRoutes = (app) => {
  app.post("/api/users/signup", registerUser);
  app.post("/api/users/login", LoginUser);
};
