import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import AdminUser from "@/models/AdminUser";
import { generateToken } from "@/lib/jwt";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const { email, password } = body;
    console.log("Received", email, password);

    // Validate fields
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password required",
        },
        { status: 400 }
      );
    }

    // Find user
    const user = await AdminUser.findOne({
      email,
    }).select("+password");
    console.log("User found:", user);

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid credentials",
        },
        { status: 401 }
      );
    }

    console.log("Entered:", password);
console.log("DB Password:", user.password);

    // Compare password
    const isMatch =
      await user.comparePassword(password);

      console.log("Matched:", isMatch);

    if (!isMatch) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid credentials",
        },
        { status: 401 }
      );
    }

    // Generate token
    const token = generateToken(user);

    // Remove password
    user.password = undefined;

    // Response
    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user,
    });

    // Set cookie
    response.cookies.set({
      name: "nirmantoken",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}