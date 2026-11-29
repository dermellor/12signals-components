import * as React from "react";

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: React.ReactNode;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "checked" | "onChange" | "children"> & { children?: React.ReactNode };

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, onCheckedChange, disabled, label, className, children, ...rest },
  ref,
) {
  const cn = ["ds-Switch", className].filter(Boolean).join(" ");
  return (
    <label className={cn} data-checked={checked || undefined} data-disabled={disabled || undefined}>
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        {...rest}
      >
        <span className="ds-SwitchKnob" aria-hidden />
      </button>
      {(label != null || children != null) && (
        <span className="ds-SwitchLabel">{label ?? children}</span>
      )}
    </label>
  );
});
