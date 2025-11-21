import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import User from "../model/user.js";
import Token from "../model/token.js";
import { response } from "express";

dotenv.config();

//Signup

export const signupUser = async (request, response) => {
  try {
    //const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(request.body.password, 10);

    const user = {
      email: request.body.email,
      username: request.body.username,
      password: hashedPassword,
    };

    const newUser = new User(user);
    await newUser.save();

    return response.status(200).json({ msg: "signup sucessful" });
  } catch (error) {
    return response.status(500).json({ msg: "Error while signup the user" });
  }
};

//Login in

export const loginUser = async (request, response) => {
  const { identifier, password } = request.body;

  if (!identifier || !password) {
    return response
      .status(400)
      .json({ message: "Identifier and password are required." });
  }

  try {
    const user = await User.findOne({
      $or: [{ username: identifier }, { email: identifier }],
    });

    if (!user) {
      return response.status(401).json({ message: "Invalid User." }); // 401 Unauthorized
    }

    let match = await bcrypt.compare(request.body.password, user.password);
    if (match) {
      const accessToken = jwt.sign(
        user.toJSON(),
        process.env.ACCESS_SECRET_KEY,
        { expiresIn: "15m" }
      );
      const refreshToken = jwt.sign(
        user.toJSON(),
        process.env.REFRESH_SECRET_KEY
      );

      const newToken = new Token({ token: refreshToken });
      await newToken.save();

      return response
        .status(200)
        .json({
          accessToken: accessToken,
          refreshToken: refreshToken,
          email: user.email,
          username: user.username,
        });
    } else {
      return response.status(400).json({ msg: "Password does not match" });
    }
  } catch (error) {
    return response.status(500).json({ msg: "Error while login in user" });
  }
};
