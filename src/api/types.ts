export type TicketStatus = "Open" | "In progress" | "Resolved";
export type TicketPriority = "Urgent" | "High" | "Medium" | "Low";

export type Ticket = {
  id: string;
  subject: string;
  customer: string;
  initials: string;
  status: TicketStatus;
  priority: TicketPriority;
  channel: "Email" | "Chat" | "Web";
  updated: string;
  category: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  message?: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  plan: string;
  tickets: number;
  health: "Healthy" | "At risk" | "Needs attention";
  initials: string;
};

export type DashboardStats = {
  openTickets: number;
  resolved: number;
  avgResponse: string;
  aiResolution: number;
};

export type NewCustomer = Omit<Customer, "id" | "tickets" | "initials">;
export type NewTicket = Pick<
  Ticket,
  "subject" | "customer" | "priority" | "channel" | "category"
> & { message: string };
