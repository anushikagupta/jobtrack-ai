import { getCurrentUser, loginUser, registerUser, logoutUser } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { guestMiddleware } from "../middleware/guestMiddleware.js";

export const authRoutes = (app) => {
  //public routes
   app.post("/api/auth/signup", guestMiddleware, registerUser);
  app.post("/api/auth/login", guestMiddleware, loginUser);

  app.post("/api/auth/logout", logoutUser);
    // Protected route
  app.get("/api/auth/me", authMiddleware, getCurrentUser);

};
