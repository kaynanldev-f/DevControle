"use client";
import { useContext, useRef, MouseEvent } from "react";
import { ModalContext } from "@/providers/modalContext";
import { Customer } from "@/types/customerTypes";
import { Ticket } from "@/types/ticketTypes";
interface ticketProps {
  ticket: Ticket;
  customer: Customer;
}
export function ModalTicket(details: ticketProps) {
  const { handleVisibleChange } = useContext(ModalContext);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const handleModalClick = (e: MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      handleVisibleChange();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/80 p-4"
      onClick={handleModalClick}
    >
      <div
        ref={modalRef}
        className="bg-white shadow-lg w-full md:w-1/2 max-w-2xl max-h-[90vh] overflow-y-auto p-3 rounded"
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-bold text-lg md:text-2xl">Detalhes do chamado</h1>
          <button
            className="bg-red-500 p-1 px-2 text-white rounded"
            onClick={handleVisibleChange}
          >
            Fechar
          </button>
        </div>

        <div className="flex flex-wrap gap-1 mb-2">
          <h2 className="font-bold">Nome:</h2>
          <p>{details.ticket?.title}</p>
        </div>

        <div className="flex flex-wrap flex-col gap-1 mb-2">
          <h2 className="font-bold">Descrição:</h2>
          <p>{details.ticket?.description}</p>
        </div>

        <div className="w-full border-b-[1.5px] my-4"></div>
        <h1 className="font-bold text-lg mb-4">Detalhes do cliente</h1>

        <div className="flex flex-wrap gap-1 mb-2">
          <h2 className="font-bold">Nome:</h2>
          <p>{details.ticket?.userId}</p>
        </div>

        <div className="flex flex-wrap gap-1 mb-2">
          <h2 className="font-bold">Telefone:</h2>
          <p>{details.customer?.phone}</p>
        </div>

        <div className="flex flex-wrap gap-1 mb-2">
          <h2 className="font-bold">Email:</h2>
          <p>{details.customer?.email}</p>
        </div>
      </div>
    </div>
  );
}
