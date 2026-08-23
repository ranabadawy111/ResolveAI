import { Search, UserPlus } from "lucide-react";
import { useState } from "react";
import AddCustomerModal from "../components/customers/AddCustomerModal";
import { useGetCustomersQuery } from "../api/api";
import Panel from "../components/ui/Panel";
import CustomerTable from "../components/customers/CustomerTable";

export default function Customers() {
  const { data = [] } = useGetCustomersQuery();
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
      <div className="flex items-end justify-between mb-7">
        <div>
          <p className="text-xs text-indigo-300 font-mono uppercase tracking-[.16em] mb-2">
            Relationship intelligence
          </p>
          <h1 className="font-display text-3xl font-semibold">Customers</h1>
          <p className="text-sm text-slate-500 mt-2">
            See account health alongside support activity.
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 px-4 py-2.5 rounded-xl text-xs font-medium"
        >
          <UserPlus size={15} /> Add customer
        </button>
      </div>
      <Panel>
        <div className="p-4 border-b border-white/[.06] flex items-center gap-2">
          <Search size={15} className="text-slate-600" />
          <span className="text-sm text-slate-700">Search customers...</span>
        </div>
        <CustomerTable customers={data} />
      </Panel>
      <AddCustomerModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
