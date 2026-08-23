import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import FormField from "./FormField";

export type SelectOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type SelectProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  renderOption?: (option: SelectOption) => ReactNode;
};

export default function Select({
  label,
  value,
  onChange,
  options,
  placeholder = "Select an option",
  error,
  disabled = false,
  className = "",
  renderOption,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close with Escape
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelect = (option: SelectOption) => {
    if (option.disabled) return;

    onChange(option.value);
    setOpen(false);
  };

  return (
    <FormField label={label ?? ""}>
      <div ref={containerRef} className={`relative ${className}`}>
        {/* Trigger */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen((current) => !current)}
          className={`
            w-full
            h-10
            rounded-xl
            border
            px-3.5
            text-left
            text-sm
            flex
            items-center
            justify-between
            gap-3
            transition-all
            duration-200
            outline-none

            ${
              open
                ? "border-indigo-400 ring-2 ring-indigo-500/20 bg-white/[0.08]"
                : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.06]"
            }

            ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}

            ${error ? "border-rose-400/70 focus:border-rose-400" : ""}
          `}
          aria-haspopup="listbox"
          aria-expanded={open}
        >
          <span
            className={selectedOption ? "text-slate-100" : "text-slate-500"}
          >
            {selectedOption?.label ?? placeholder}
          </span>

          <ChevronDown
            size={16}
            className={`
              shrink-0
              text-slate-400
              transition-transform
              duration-200
              ${open ? "rotate-180 text-indigo-400" : ""}
            `}
          />
        </button>

        {/* Dropdown */}
        {open && !disabled && (
          <div
            className="
              absolute
              z-[100]
              left-0
              right-0
              mt-2
              overflow-hidden
              rounded-xl
              border
              border-white/10
              bg-[#171b2b]
              shadow-2xl
              shadow-black/30
              py-1.5
              animate-in
              fade-in
              slide-in-from-top-1
              duration-150
            "
            role="listbox"
          >
            {options.length === 0 ? (
              <div className="px-3.5 py-3 text-sm text-slate-500">
                No options available
              </div>
            ) : (
              <div className="max-h-56 overflow-y-auto">
                {options.map((option) => {
                  const isSelected = option.value === value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={option.disabled}
                      onClick={() => handleSelect(option)}
                      className={`
                        w-full
                        px-3.5
                        py-2.5
                        text-left
                        text-sm
                        flex
                        items-center
                        justify-between
                        gap-3
                        transition-colors

                        ${
                          option.disabled
                            ? "text-slate-600 cursor-not-allowed"
                            : "text-slate-300 hover:bg-white/[0.06] hover:text-white cursor-pointer"
                        }

                        ${isSelected ? "bg-indigo-500/10 text-indigo-300" : ""}
                      `}
                    >
                      <span>
                        {renderOption ? renderOption(option) : option.label}
                      </span>

                      {isSelected && (
                        <Check size={15} className="shrink-0 text-indigo-400" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
      </div>
    </FormField>
  );
}
