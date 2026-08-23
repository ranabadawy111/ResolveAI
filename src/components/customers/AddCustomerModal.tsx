import { useState, type FormEvent } from "react";
import { useCreateCustomerMutation } from "../../api/api";
import Modal from "../ui/Modal";
import FormField, { inputClass } from "../ui/FormField";
import Select from "../ui/Select";

export default function AddCustomerModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [createCustomer, { isLoading }] = useCreateCustomerMutation();
  const [form, setForm] = useState({
    name: "",
    email: "",
    plan: "Growth",
    health: "Healthy" as "Healthy" | "At risk" | "Needs attention",
  });
  const [error, setError] = useState("");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim())
      return setError("Name and email are required.");
    try {
      await createCustomer(form).unwrap();
      setForm({ name: "", email: "", plan: "Growth", health: "Healthy" });
      onClose();
    } catch {
      setError("Could not add customer. Please try again.");
    }
  };
  return (
    <Modal open={open} onClose={onClose} title="Add customer">
      <form onSubmit={submit} className="space-y-4">
        <FormField label="Full name">
          <input
            className={inputClass}
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Maya Chen"
          />
        </FormField>
        <FormField label="Email">
          <input
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="maya@company.com"
          />
        </FormField>
        <div className="grid sm:grid-cols-2 gap-3">
          <Select
            label="Plan"
            value={form.plan}
            onChange={(value) =>
              setForm((f) => ({
                ...f,
                plan: value,
              }))
            }
            options={[
              { value: "Growth", label: "Growth" },
              { value: "Scale", label: "Scale" },
              { value: "Enterprise", label: "Enterprise" },
            ]}
          />

          <Select
            label="Health"
            value={form.health}
            onChange={(value) =>
              setForm((f) => ({
                ...f,
                health: value as typeof f.health,
              }))
            }
            options={[
              { value: "Healthy", label: "Healthy" },
              { value: "At risk", label: "At risk" },
              { value: "Needs attention", label: "Needs attention" },
            ]}
          />
        </div>
        {error && <p className="text-xs text-rose-300">{error}</p>}
        <button
          disabled={isLoading}
          className="w-full rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 py-2.5 text-sm font-medium"
        >
          {isLoading ? "Adding…" : "Add customer"}
        </button>
      </form>
    </Modal>
  );
}
