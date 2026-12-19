import { Container } from "@/components/container";
import { protectRoute } from "@/utils/protectRoute";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
export default async function NewTicket() {
  await protectRoute();
  const session = await auth();
  if (!session) return;

  const customers = await prisma.customer.findMany({
    where: {
      userId: session.user.id,
    },
  });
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

        <form className="flex flex-col mt-6">
          <label className="mb-1 font-medium text-lg">Nome do chamado</label>
          <input
            className="w-full border-2 rounded-md px-2 mb-2 h-11"
            type="text"
            placeholder="Digite o nome do chamado"
            required
          />

          <label className="mb-1 font-medium text-lg">
            Descreva o problema
          </label>
          <textarea
            className="w-full border-2 rounded-md px-2 mb-2 h-24 resize-none"
            placeholder="Descreva o problema..."
            required
          ></textarea>

          <label className="mb-1 font-medium text-lg">
            Selecione o cliente
          </label>
          {customers.length !== 0 ? (
            <select className="w-full border-2 rounded-md px-2 mb-2 h-11 resize-none bg-white">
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
        </form>
      </main>
    </Container>
  );
}
