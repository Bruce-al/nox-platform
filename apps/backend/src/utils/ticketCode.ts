import { nanoid } from "nanoid";

export function createTicketCode() {
  return `NOX-${nanoid(24)}`;
}

