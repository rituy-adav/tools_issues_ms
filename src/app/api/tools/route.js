import db from "@/lib/db";
import { NextResponse } from "next/server";

/* ===========================
   GET - All Tools
=========================== */
export async function GET() {
  try {
    const [rows] = await db.query("SELECT * FROM tools ORDER BY id DESC");

    return NextResponse.json({
      success: true,
      data: rows,
    });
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

/* ===========================
   POST - Add Tool
=========================== */
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      tool_name,
      tool_category,
      inventory_number,
      quantity,
      image,
    } = body;

    await db.query(`INSERT INTO tools(tool_name, tool_category, inventory_number, quantity, image)
      VALUES (?, ?, ?, ?, ?)`, [tool_name, tool_category, inventory_number,
        quantity, image,]);
    return NextResponse.json({ 
      success: true,
      message: "Tool Added Successfully",
    });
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

/* ===========================
   PUT - Update Tool
=========================== */
export async function PUT(request) {
  try {
    const body = await request.json();

    const {
      id,
      tool_name,
      tool_category,
      inventory_number,
      quantity,
      image,
    } = body;

    await db.query(
      `UPDATE tools SET tool_name=?, tool_category=?,
       inventory_number=?, quantity=?,
       image=?
       WHERE id=?`,
      [
        tool_name,
        tool_category,
        inventory_number,
        quantity,
        image,
        id,
      ]
    );

    return NextResponse.json({
      success: true,
      message: "Tool Updated Successfully",
    });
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

/* Delete Tool*/
export async function DELETE(request) {
  try {
    const { id } = await request.json();

    await db.query("DELETE FROM tools WHERE id=?", [id]);

    return NextResponse.json({
      success: true,
      message: "Tool Deleted Successfully",
    });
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