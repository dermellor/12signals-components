// src/design-system/components/Checkbox.tsx
import * as React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var Checkbox = React.forwardRef(function Checkbox2({ checked, onChange, disabled, label, size = "md", className, ...rest }, ref) {
  const boxId = React.useId();
  const cn = ["ds-Checkbox", className].filter(Boolean).join(" ");
  return /* @__PURE__ */ jsxs("label", { className: cn, "data-size": size, "data-disabled": disabled || void 0, children: [
    /* @__PURE__ */ jsx(
      "input",
      {
        ref,
        id: boxId,
        type: "checkbox",
        checked,
        disabled,
        onChange: (e) => onChange(e.target.checked),
        ...rest
      }
    ),
    /* @__PURE__ */ jsx("span", { className: "ds-CheckboxBox", "aria-hidden": true, children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 12 12", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ jsx("path", { d: "M2.5 6.5 5 9l4.5-6" }) }) }),
    label != null && /* @__PURE__ */ jsx("span", { className: "ds-CheckboxLabel", children: label })
  ] });
});

export {
  Checkbox
};
//# sourceMappingURL=chunk-2PJH47H2.js.map