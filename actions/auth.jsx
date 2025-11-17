"use server";

import connectDB from "../lib/mongodb";
import User from "../models/User";
import bcrypt from "bcrypt";

export async function registerUserAction(data) {
  await connectDB();

  const { email, password, username } = data;

  if (!email || !password) {
    return { success: false, message: "Email and password are required." };
  }

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    await User.create({
      email,
      password: hashedPassword,
      username,
    });

    return {
      success: true,
      message: "Registration successful.",
    };
  } catch (error) {
    return {
      success: false,
      message: "There is an error.please try again.",
    };
  }
}
