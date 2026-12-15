import jwt from "jsonwebtoken";

export const guestMiddleware = (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return next();
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);

    return res.status(409).json({
      success: false,
      message: "You are already logged in. Please logout first.",
    });
  } catch (error) {
    // Invalid or expired token: allow login.
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    next();
  }
};