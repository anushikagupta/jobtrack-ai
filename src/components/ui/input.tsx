import { useId, type InputHTMLAttributes } from "react";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
};

export function Input({
  id,
  label,
  hint,
  error,
  className = "",
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionIds = [
    ariaDescribedBy,
    hint ? `${inputId}-hint` : undefined,
    error ? `${inputId}-error` : undefined,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-2">
      <label
        className="block text-sm font-semibold text-slate-700"
        htmlFor={inputId}
      >
        {label}
      </label>
      <input
        className={`min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-purpleblue-500 focus:ring-4 focus:ring-purpleblue-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 ${className}`}
        id={inputId}
        aria-describedby={descriptionIds || undefined}
        aria-invalid={error ? true : undefined}
        {...props}
      />
      {hint && (
        <p className="text-xs leading-5 text-slate-500" id={`${inputId}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="text-xs leading-5 text-red-600" id={`${inputId}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
