// src/design-system/components/Badge.tsx
import { jsx } from "react/jsx-runtime";
function Badge({
  as,
  variant = "solid",
  tone = "solid",
  size = "md",
  className,
  children,
  ...rest
}) {
  const Comp = as || "span";
  return /* @__PURE__ */ jsx(Comp, { className: ["ds-Badge", className].filter(Boolean).join(" "), "data-variant": variant, "data-tone": tone, "data-size": size, ...rest, children });
}

export {
  Badge
};
//# sourceMappingURL=chunk-STJ72HUR.js.map