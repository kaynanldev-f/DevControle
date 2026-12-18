import { auth } from "@/auth";
import { redirect } from "next/navigation";

export async function protectRoute() {
  const session = await auth();
  console.log("Session:", session);
  if (!session) {
    redirect("/");
  }

  return session;
}
