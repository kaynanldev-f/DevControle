import { protectRoute } from "@/utils/protectRoute";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  await protectRoute();
  const { name, email, phone, userId } = await request.json();

  try {
    await prisma.customer.create({
      data: {
        name,
        email,
        phone,
        userId,
      },
    });
    console.log("Customer created successfully");
    return NextResponse.json({ message: "Cliente cadastrado com sucesso!" });
  } catch (error) {
    console.error("Error creating customer:", error);
    return NextResponse.json(
      { error: "Failed to create customer" },
      { status: 500 },
    );
  }
}
