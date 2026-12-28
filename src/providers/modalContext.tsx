"use client";

import { createContext, ReactNode, useState } from "react";
import { Ticket } from "@/types/ticketTypes";
import { Customer } from "@/types/customerTypes";
import { ModalTicket } from "@/components/modal";
interface ModalProviderProps {
  visible: boolean;
  handleVisibleChange: () => void;
  setDetailsTicket: (details: TicketInfo) => void;
  ticket: TicketInfo | undefined;
}

interface TicketInfo {
  ticket: Ticket | null;
  customer: Customer | null;
}
export const ModalContext = createContext({} as ModalProviderProps);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [ticket, setTicket] = useState<TicketInfo>();
  function handleVisibleChange() {
    setVisible(!visible);
  }

  function setDetailsTicket(details: TicketInfo) {
    setTicket(details);
  }
  return (
    <ModalContext.Provider
      value={{ visible, handleVisibleChange, ticket, setDetailsTicket }}
    >
      {visible && (
        <ModalTicket ticket={ticket?.ticket!} customer={ticket?.customer!} />
      )}
      {children}
    </ModalContext.Provider>
  );
}
