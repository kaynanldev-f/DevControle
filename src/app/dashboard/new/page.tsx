import { Container } from "@/components/container";
import { protectRoute } from "@/utils/protectRoute";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function NewTicket() {
  await protectRoute();
  const session = await auth();

  const customers = await prisma.customer.findMany({
    where: {
      userId: session?.user.id,
    },
  });

  async function handleSubmit(formData: FormData) {
    "use server";
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const customerId = formData.get("customerId") as string;

    if (!customerId || typeof customerId !== "string") {
      throw new Error("Todos os campos são obrigatórios.");
    }

    await prisma.ticket.create({
      data: {
        title: title as string,
        description: description as string,
        customerId: customerId as string,
        status: "Aberto",
        userId: session?.user.id as string,
      },
      include: {
        customer: true,
      },
    });

    console.log("Chamado criado com sucesso!");
    redirect("/dashboard");
  }

  return (
    <Container>
      <main className="mt-9 mb-2">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-white px-4 py-1 rounded bg-gray-900"
          >
            Voltar
          </Link>
          <h1 className="text-3xl font-bold">Novo chamados</h1>
        </div>

        <form className="flex flex-col mt-6" action={handleSubmit}>
          <label className="mb-1 font-medium text-lg">Nome do chamado</label>
          <input
            className="w-full border-2 rounded-md px-2 mb-2 h-11"
            type="text"
            placeholder="Digite o nome do chamado"
            required
            name="title"
          />

          <label className="mb-1 font-medium text-lg">
            Descreva o problema
          </label>
          <textarea
            className="w-full border-2 rounded-md px-2 mb-2 h-24 resize-none"
            placeholder="Descreva o problema..."
            required
            name="description"
          ></textarea>

          <label className="mb-1 font-medium text-lg">
            Selecione o cliente
          </label>
          {customers.length !== 0 ? (
            <select
              className="w-full border-2 rounded-md px-2 mb-2 h-11 resize-none bg-white"
              name="customerId"
            >
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>
          ) : (
            <p>
              Nenhum cliente cadastrado.{" "}
              <Link
                href="/dashboard/customer/new"
                className="text-blue-500 underline"
              >
                Cadastre um novo cliente
              </Link>
            </p>
          )}

          <button
            className="bg-blue-500 text-white px-4 py-2 mt-4 rounded-md hover:bg-blue-600 transition-colors"
            type="submit"
          >
            Criar chamado
          </button>
        </form>
      </main>
    </Container>
  );
}
