import { createUser, loginUser } from "../services/UserService.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
    }

    const user = await createUser({
      name,
      email,
      password,
      message: "User registered successfully",
    });
    if (!user) {
      return res.status(409).json({ message: "Email already registered" });
    }

    res.status(201).json({ id: user._id, name: user.name, email: user.email });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
export const LoginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await loginUser(email, password);
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res
      .status(200)
      .json({
        id: user._id,
        name: user.name,
        email: user.email,
        message: "Login successful",
      });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
