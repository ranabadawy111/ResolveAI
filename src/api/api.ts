import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  DashboardStats,
  Ticket,
  Customer,
  NewCustomer,
  NewTicket,
} from "./types";
import {
  stats,
  tickets as seedTickets,
  customers as seedCustomers,
} from "../data/mockData";

const STORAGE = {
  tickets: "resolveai_tickets",
  customers: "resolveai_customers",
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getTickets() {
  return read<Ticket[]>(STORAGE.tickets, seedTickets);
}
function getCustomers() {
  return read<Customer[]>(STORAGE.customers, seedCustomers);
}
function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Tickets", "Customers"],
  endpoints: (builder) => ({
    getStats: builder.query<DashboardStats, void>({
      queryFn: async () => ({ data: stats }),
    }),
    getTickets: builder.query<Ticket[], void>({
      queryFn: async () => ({ data: getTickets() }),
      providesTags: ["Tickets"],
    }),
    getTicket: builder.query<Ticket, string>({
      queryFn: async (id) => {
        const ticket = getTickets().find((item) => item.id === id);
        return ticket
          ? { data: ticket }
          : { error: { status: 404, data: "Ticket not found" } };
      },
      providesTags: (_result, _error, id) => [{ type: "Tickets", id }],
    }),
    createTicket: builder.mutation<Ticket, NewTicket>({
      queryFn: async (payload) => {
        const current = getTickets();
        const ticket: Ticket = {
          ...payload,
          id: String(Math.floor(1000 + Math.random() * 9000)),
          initials: initials(payload.customer),
          status: "Open",
          updated: "just now",
          sentiment: "Neutral",
        };
        write(STORAGE.tickets, [ticket, ...current]);
        return { data: ticket };
      },
      invalidatesTags: ["Tickets"],
    }),
    getCustomers: builder.query<Customer[], void>({
      queryFn: async () => ({ data: getCustomers() }),
      providesTags: ["Customers"],
    }),
    createCustomer: builder.mutation<Customer, NewCustomer>({
      queryFn: async (payload) => {
        const current = getCustomers();
        const customer: Customer = {
          ...payload,
          id: `cus-${Date.now()}`,
          tickets: 0,
          initials: initials(payload.name),
        };
        write(STORAGE.customers, [customer, ...current]);
        return { data: customer };
      },
      invalidatesTags: ["Customers"],
    }),
  }),
});

export const {
  useGetStatsQuery,
  useGetTicketsQuery,
  useGetTicketQuery,
  useCreateTicketMutation,
  useGetCustomersQuery,
  useCreateCustomerMutation,
} = api;
