import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, // no duplicate emails
    lowercase: true, // automatically convert to lowercase
    trim: true, // remove spaces
    match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Please enter a valid email"],
  },
  username: {
    type: String,
    required: true, // must be provided
    unique: true, // no duplicate usernames
    trim: true, // remove spaces around
    minlength: 3, // at least 3 characters
    maxlength: 30, // prevent very long usernames
    match: [
      /^[a-zA-Z0-9_]+$/, // only letters, numbers, underscore
      "Username can only contain letters, numbers, and underscores",
    ],
  },
  password: {
    type: String,
    required: true,
    minlength: 8, // enforce at least 8 characters
    maxlength: 128,
  },
});

const user = mongoose.model("user", userSchema);

export default user;
