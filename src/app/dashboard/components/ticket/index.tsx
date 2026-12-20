"use client";
import { FiTrash2, FiFile } from "react-icons/fi";
import type { Ticket } from "@/types/ticketTypes";
import type { Customer } from "@/types/customerTypes";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
interface TicketItemProps {
  ticket: Ticket;
  customer: Customer;
}

export function TicketItem({ ticket, customer }: TicketItemProps) {
  const router = useRouter();

  async function handleDeleteTicket(ticketId: string) {
    try {
      await api.patch(`/api/ticket`, {
        id: ticketId,
      });

      router.refresh();
    } catch (error) {
      console.error("Failed to delete ticket:", error);
    }
  }

  return (
    <>
      <tr className="border-b-2 border-b-slate-200 h-16 last:border-b-0 bg-slate-100 hover:bg-gray-200 duration-300">
        <td className="text-left pl-1">{customer.name}</td>
        <td className="text-left hidden sm:table-cell">
          {ticket.createdAt.toLocaleDateString("pt-br")}
        </td>
        <td className="text-left">
          <span className="bg-green-500 px-2 py-1 rounded">
            {ticket.status}
          </span>
        </td>
        <td className="text-left">
          <button className="mr-2">
            <FiTrash2
              size={24}
              color="#EF4444"
              onClick={() => handleDeleteTicket(ticket.id)}
            />
          </button>
          <button>
            <FiFile size={24} color="#3b82f6" />
          </button>
        </td>
      </tr>
    </>
  );
}
