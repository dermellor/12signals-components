import * as React from "react";

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: React.ReactNode;
  size?: "sm" | "md";
  className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "checked" | "onChange" | "size" | "type">;

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { checked, onChange, disabled, label, size = "md", className, ...rest },
  ref,
) {
  const boxId = React.useId();
  const cn = ["ds-Checkbox", className].filter(Boolean).join(" ");
  return (
    <label className={cn} data-size={size} data-disabled={disabled || undefined}>
      <input
        ref={ref}
        id={boxId}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        {...rest}
      />
      <span className="ds-CheckboxBox" aria-hidden>
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 6.5 5 9l4.5-6" />
        </svg>
      </span>
      {label != null && <span className="ds-CheckboxLabel">{label}</span>}
    </label>
  );
});
