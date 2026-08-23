import { useState, type FormEvent } from "react";
import { useCreateTicketMutation, useGetCustomersQuery } from "../../api/api";
import Modal from "../ui/Modal";
import FormField, { inputClass } from "../ui/FormField";
import Select from "../ui/Select";

export default function NewTicketModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { data: customers = [] } = useGetCustomersQuery();
  const [createTicket, { isLoading }] = useCreateTicketMutation();
  const [form, setForm] = useState({
    subject: "",
    customer: "",
    priority: "Medium" as "Urgent" | "High" | "Medium" | "Low",
    channel: "Web" as "Email" | "Chat" | "Web",
    category: "General",
    message: "",
  });
  const [error, setError] = useState("");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.subject.trim() || !form.customer || !form.message.trim())
      return setError("Subject, customer and message are required.");
    try {
      await createTicket(form).unwrap();
      setForm({
        subject: "",
        customer: "",
        priority: "Medium",
        channel: "Web",
        category: "General",
        message: "",
      });
      onClose();
    } catch {
      setError("Could not create ticket. Please try again.");
    }
  };
  return (
    <Modal open={open} onClose={onClose} title="Create new ticket">
      <form onSubmit={submit} className="space-y-4">
        <FormField label="Subject">
          <input
            className={inputClass}
            value={form.subject}
            onChange={(e) =>
              setForm((f) => ({ ...f, subject: e.target.value }))
            }
            placeholder="Payment failed after upgrade"
          />
        </FormField>
        <Select
          label="Customer"
          value={form.customer}
          onChange={(value) => setForm((f) => ({ ...f, customer: value }))}
          placeholder="Select customer"
          options={customers.map((c) => ({
            value: c.name,
            label: c.name,
          }))}
        />
        <div className="grid sm:grid-cols-3 gap-3">
          <Select
            label="Priority"
            value={form.priority}
            onChange={(value) =>
              setForm((f) => ({
                ...f,
                priority: value as typeof f.priority,
              }))
            }
            options={[
              { value: "Urgent", label: "Urgent" },
              { value: "High", label: "High" },
              { value: "Medium", label: "Medium" },
              { value: "Low", label: "Low" },
            ]}
          />
          <Select
            label="Channel"
            value={form.channel}
            onChange={(value) =>
              setForm((f) => ({
                ...f,
                channel: value as typeof f.channel,
              }))
            }
            options={[
              { value: "Email", label: "Email" },
              { value: "Chat", label: "Chat" },
              { value: "Web", label: "Web" },
            ]}
          />
          <FormField label="Category">
            <input
              className={inputClass}
              value={form.category}
              onChange={(e) =>
                setForm((f) => ({ ...f, category: e.target.value }))
              }
              placeholder="Billing"
            />
          </FormField>
        </div>
        <FormField label="Message">
          <textarea
            rows={4}
            className={inputClass + " resize-none"}
            value={form.message}
            onChange={(e) =>
              setForm((f) => ({ ...f, message: e.target.value }))
            }
            placeholder="Describe the customer's issue…"
          />
        </FormField>
        {error && <p className="text-xs text-rose-300">{error}</p>}
        <button
          disabled={isLoading}
          className="w-full rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 py-2.5 text-sm font-medium"
        >
          {isLoading ? "Creating…" : "Create ticket"}
        </button>
      </form>
    </Modal>
  );
}
