// User schema => schema defines in which formate the users data will be saved in the database.

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  // store the user's name.
  name: {
    type: String,
    required: true,
    trim: true,
  },

  // store the user's email.
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },

  // store the user's phone number.
  phone: {
    type: String,
    required: true,
    trim: true,
  },

  // store the user's password.
  password: {
    type: String,
    required: true,
  },

  // Store user saved addresses.
  addresses: [
    { fullName: { type: String, required: true } },
    { phone: { type: String, required: true } },
    { street: { type: String, required: true } },
    { area: { type: String, required: true } },
    { city: { type: String, required: true } },
    { state: { type: String, required: true } },
    { pincode: { type: String, required: true } },
    { isDefault: { type: Boolean, default: false } },
  ],
});

const User = mongoose.model("User", userSchema);

module.exports = User;
