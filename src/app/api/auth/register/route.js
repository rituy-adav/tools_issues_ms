import db from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, email, mobile, password, level } = body;

    const [emailCheck] = await db.query(
      "SELECT * FROM mechanics WHERE email=?",
      [email]
    );

    if (emailCheck.length > 0) {
      return NextResponse.json(
        { message: "Email already exists" },
        { status: 400 }
      );
    }

    const hashPassword = await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO mechanics(name,email,mobile,password,level)
       VALUES(?,?,?,?,?)`,
      [name, email, mobile, hashPassword, level]
    );

    return NextResponse.json({
      success: true,
      message: "Registration Successful",
    });
  } catch (error) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}