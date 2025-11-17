import connectDB from "../../../lib/mongodb";
import User from "../../../models/User";
import bcrypt from "bcryptjs";

export async function POST(request) {
  await connectDB();

  try {
    const body = await request.json();
    const { email, password, username } = body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      email,
      password: hashedPassword,
      username,
    });

    const responseData = {
      success: true,
      message: "Registration successful.",
      data: { email: user.email, username: user.username },
    };

    return new Response(JSON.stringify(responseData), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    let errorMessage = "Registration failed due to a server error.";
    let statusCode = 400;

    const errorData = { success: false, message: errorMessage };

    return new Response(JSON.stringify(errorData), {
      status: statusCode,
      headers: { "Content-Type": "application/json" },
    });
  }
}
