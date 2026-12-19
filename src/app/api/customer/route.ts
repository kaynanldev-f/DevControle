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

    return NextResponse.json({ message: "Cliente cadastrado com sucesso!" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create customer" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  await protectRoute();
  const userId = request.nextUrl.searchParams.get("id");

  if (!userId) {
    return NextResponse.json(
      { error: "Failed to delete customer" },
      { status: 400 },
    );
  }
  try {
    await prisma.customer.delete({
      where: {
        id: userId as string,
      },
    });
    return NextResponse.json({
      message: "Cliente excluído com sucesso",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete customer" },
      { status: 500 },
    );
  }
}
