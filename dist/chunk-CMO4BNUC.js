// src/design-system/components/Switch.tsx
import * as React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var Switch = React.forwardRef(function Switch2({ checked, onCheckedChange, disabled, label, className, children, ...rest }, ref) {
  const cn = ["ds-Switch", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("label", { className: cn, "data-checked": checked || void 0, "data-disabled": disabled || void 0, children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        ref,
        type: "button",
        role: "switch",
        "aria-checked": checked,
        disabled,
        onClick: () => onCheckedChange(!checked),
        ...rest,
        children: /* @__PURE__ */ jsx("span", { className: "ds-SwitchKnob", "aria-hidden": true })
      }
    ),
    (label != null || children != null) && /* @__PURE__ */ jsx("span", { className: "ds-SwitchLabel", children: label != null ? label : children })
  ] });
});

export {
  Switch
};
//# sourceMappingURL=chunk-CMO4BNUC.js.map