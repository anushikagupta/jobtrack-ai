import { LoginUser, registerUser } from "../controllers/authController.js";

export const userRoutes = (app) => {
  app.post("/api/auth/signup", registerUser);
  app.post("/api/auth/login", LoginUser);
  

};
