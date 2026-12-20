import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { protectRoute } from "@/utils/protectRoute";

export async function PATCH(request: NextRequest) {
  await protectRoute();
  const { id } = await request.json();

  try {
    await prisma.ticket.update({
      where: {
        id: id,
      },
      data: {
        status: "Fechado",
      },
    });

    return NextResponse.json({ message: "Ticket status updated successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update ticket status" },
      { status: 500 },
    );
  }
}
