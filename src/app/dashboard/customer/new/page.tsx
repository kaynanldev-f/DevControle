"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { Container } from "@/components/container";
import { zodResolver } from "@hookform/resolvers/zod";
import Input from "@/components/input";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const schema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().refine(
    (value) => {
      return /^\(?[1-9]{2}\)?\s?9?[0-9]{4}-?[0-9]{4}$/.test(value);
    },
    {
      message: "O número de telefone deve estar no formato (99) 99999-9999",
    },
  ),
});

type formData = z.infer<typeof schema>;

export default function NewCustomer() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<formData>({
    resolver: zodResolver(schema),
  });

  const router = useRouter();
  const { data: session, status } = useSession();

  async function handleRegister(data: formData) {
    if (status !== "authenticated") {
      return;
    }
    try {
      await api.post("/api/customer", {
        name: data.name,
        email: data.email,
        phone: data.phone,
        userId: session?.user?.id,
      });
      router.push("/dashboard/customer");
    } catch (error) {
      console.error("Error creating customer:", error);
    }
  }

  return (
    <Container>
      <form onSubmit={handleSubmit(handleRegister)}>
        <label className="mb-3 text-lg font-medium" htmlFor="name">
          Nome completo:
        </label>
        <Input
          name="name"
          type="text"
          placeholder="Digite o nome completo"
          register={register}
          error={errors.name?.message}
        />

        <div className="flex gap-3 mb-6 mt-4">
          <div className="flex flex-1 flex-col">
            <label className="mb-3 text-lg font-medium" htmlFor="phone">
              Telefone:
            </label>
            <Input
              name="phone"
              type="text"
              placeholder="Digite o telefone"
              register={register}
              error={errors.phone?.message}
            />
          </div>
          <div className="flex flex-1 flex-col">
            <label className="mb-3 text-lg font-medium" htmlFor="email">
              Email:
            </label>
            <Input
              name="email"
              type="text"
              placeholder="Digite o email"
              register={register}
              error={errors.email?.message}
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 px-4 py-2 rounded text-white"
        >
          Cadastrar
        </button>
      </form>
    </Container>
  );
}
