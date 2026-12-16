"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { Container } from "@/components/container";
import { zodResolver } from "@hookform/resolvers/zod";
const schema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().refine(
    (value) => {
      /^\(?[1-9]{2}\)?\s?9\d{4}-?\d{4}$/.test(value);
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
  return (
    <Container>
      <h1> Pagina cadastro cliente</h1>
    </Container>
  );
}
