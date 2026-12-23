const express = require("express");

const bcrypt = require("bcryptjs");
// import user model
const User = require("./models/User");
// import order model
const Order = require("./models/Order");

const jwt = require("jsonwebtoken");

// import middleware to protect routes using JWT authentication.
const authMiddleware = require("./middleware/authMiddleware");

// import CORS to allow frontend-backend communication.
const cors = require("cors");

require("dotenv").config();
const mongoose = require("mongoose");

const app = express();

// allow request from local react frontend.
app.use(
  cors({
    origin: ["http://localhost:5173", "https://foodie-hub-rho-sage.vercel.app"],
  }),
);

app.use(express.json());

// use render's assigned port, or 5000 locally.
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");
  })
  .catch((error) => {
    console.log("MongoDB connection failed:", error);
  });

app.get("/", (req, res) => {
  res.send("Welcome to YumOra Backend!");
});

app.post("/signup", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Check required fields.
    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check if email already exists (findOne() -> check duplicate email).
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    // Hash the password.
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user.
    const newUser = new User({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
    });
  } catch (error) {
    console.log("Signup error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields.
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }
    // Find user by email.
    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare entered password with hashed password.
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Generate a JWT token ofter successful login.
    const token = jwt.sign(
      // Store the logged-in user's ID in the token.
      { userId: user._id },

      // use the secret key from .env.
      process.env.JWT_SECRET,

      // Token will remain valid for 1 day.
      { expiresIn: "1d" },
    );

    // send the jwt token and user details to the frontend.
    res.status(200).json({
      message: "Login successfully",
      // forntend will usse this token for protected APIs.
      token,
      user: {
        id: user._id,
        name: user.name,
        phone: user.phone,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Login Error:", error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

app.put("/profile", async (req, res) => {
  try {
    const { token, name, phone } = req.body;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!token) {
      return res.status(401).json({
        message: "Name and phone are required",
      });
    }

    const user = await User.findByIdAndUpdate(
      decoded.userId,
      { name: name.trim(), phone: phone.trim() },
      { new: true, runValidators: true },
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.log("Profile Update Error:", error);
    res.status(401).json({
      message: "Invalid token or request",
    });
  }
});

// protected route: only users with a valid JWT token can access it.
app.get("/profile", authMiddleware, (req, res) => {
  // send the verified user's ID back to the frontend.
  res.status(200).json({
    message: "Access granted! You are authenticated.",
    userId: req.userId,
  });
});

// Get all saved addresses of logged-in user.
app.get("/addresses", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("addresses");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      addresses: user.addresses,
    });
  } catch (error) {
    console.log("Get Addresses Error:", error);

    res.status(500).json({
      message: "Failed to fetch addresses",
    });
  }
});

// Save user's addresses.
app.put("/addresses", authMiddleware, async (req, res) => {
  try {
    const { addresses } = req.body;

    if (!Array.isArray(addresses)) {
      return res.status(400).json({
        message: "Invalid addresses data",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      { addresses },
      { new: true, runValidators: true },
    ).select("addresses");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Addresses saved successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    console.log("Save Addresses Error:", error);
    res.status(500).json({
      message: "Failed to save addresses",
    });
  }
});

// save a new order in mongoDB.
app.post("/orders", authMiddleware, async (req, res) => {
  try {
    const {
      customer,
      id,
      deliveryType,
      paymentMethod,
      paymentStatus,
      selectedUPIApp,
      items,
      total,
      date,
      status,
    } = req.body;

    // validate required order information.
    if (
      !Number.isFinite(Number(id)) ||
      !deliveryType ||
      !paymentMethod ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !Number.isFinite(Number(total)) ||
      Number(total) < 0
    ) {
      return res.status(400).json({
        message: "Invalid order details",
      });
    }

    // prevent duplicate order IDs.
    const existingOrder = await Order.findOne({ id });
    if (existingOrder) {
      return res.status(409).json({
        message: "Order ID already exists",
      });
    }

    // create order using the logged-in user's ID.
    const newOrder = new Order({
      id,
      user: req.userId,
      customer,
      deliveryType,
      paymentMethod,
      paymentStatus,
      selectedUPIApp,
      items,
      total: Number(total),
      date,
      status: status || "Placed",
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
    console.log("Create Order Error:", error);

    res.status(500).json({
      message: "Failed to place order",
    });
  }
});

// fetch orders belonging to the logged-in user.
app.get("/orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      orders,
    });
  } catch (error) {
    console.log("Fetch Orders Error:", error);

    res.status(500).json({
      message: "Failed to fetch order",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
