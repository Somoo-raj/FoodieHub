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
});

const User = mongoose.model("User", userSchema);

module.exports = User;
