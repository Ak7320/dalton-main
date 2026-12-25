import bcrypt from "bcryptjs";
import userModel from "../schema/userSchema.js";
import { generateToken } from "../utils/genereteTokens.js";
import axios from "axios";
import { oauth2Client } from "../utils/googleConfig.js";

import {
  cookieOptions,
  authCookieOptions,
} from "../utils/cookieConfig.js";

// Signup user
export const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !password
    ) {
      return res.json({
        message: "all fields are required",
      });
    }

    const checkUser = await userModel.findOne({ email });

    if (checkUser) {
      return res.json({
        message: "user  already exist",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const newUser = await userModel.create({
      name,
      email,
      password: hash,
    });

    const token = generateToken(newUser);

    res.cookie("token", token, authCookieOptions);

    return res.json({
      message: "user created",
      newUser,
    });

  } catch (error) {
    console.error("Signup error:", error.name);

    return res.status(500).json({
      message: "Server error",
    });
  }
};


// Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email ||
      !password
    ) {
      return res.json({
        message: "email or password is incorrect",
      });
    }

    const newUser = await userModel
      .findOne({ email })
      .select("+password");

    if (!newUser || !newUser.password) {
      return res.json({
        message: "email or password is incorrect",
      });
    }

    const matchedPassword = await bcrypt.compare(
      password,
      newUser.password
    );

    if (!matchedPassword) {
      return res.json({
        message: "email or password is incorrect",
      });
    }

    const token = generateToken(newUser);

    res.cookie("token", token, authCookieOptions);

    return res.json({
      message: "user logged in",
      newUser,
    });

  } catch (error) {
    console.error("Login error:", error.name);

    return res.status(500).json({
      message: "Server error",
    });
  }
};


// Login with Google
export const googleLogin = async (req, res) => {
  try {
    const { code } = req.body;

    if (typeof code !== "string" || !code) {
      return res.status(400).json({
        message: "Google authorization code required",
      });
    }

    const googleRes = await oauth2Client.getToken(code);

    const userRes = await axios.get(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: {
          Authorization:
            `Bearer ${googleRes.tokens.access_token}`,
        },
      }
    );

    if (
      !userRes.data.email ||
      userRes.data.verified_email !== true
    ) {
      return res.status(401).json({
        message: "Google email is not verified",
      });
    }

    const email = userRes.data.email;

    let user = await userModel.findOne({ email });

    if (!user) {
      user = await userModel.create({
        name: userRes.data.name,
        email,
        profilePicture: userRes.data.picture,
      });
    }

    const token = generateToken(user);

    res.cookie("token", token, authCookieOptions);

    return res.json({
      message: "user logged in",
      user,
    });

  } catch (error) {
    console.error("Google login error:", error.name);

    return res.status(500).json({
      message: "Server error",
    });
  }
};


// Logout user
export const logoutUser = (req, res) => {
  res.clearCookie("token", cookieOptions);

  return res.json({
    message: "logout succesfull",
  });
};