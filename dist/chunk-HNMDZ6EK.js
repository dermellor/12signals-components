// src/design-system/components/Tabs.tsx
import * as React from "react";
import { jsx } from "react/jsx-runtime";
var SegmentedControlCtx = React.createContext(null);
function SegmentedControlRoot({ value, defaultValue, onValueChange, children, ...rest }) {
  const [internal, setInternal] = React.useState(defaultValue || "");
  const isControlled = value !== void 0;
  const current = isControlled ? value : internal;
  const set = (v) => {
    if (!isControlled) setInternal(v);
    onValueChange == null ? void 0 : onValueChange(v);
  };
  return /* @__PURE__ */ jsx(SegmentedControlCtx.Provider, { value: { value: current, onChange: set }, children: /* @__PURE__ */ jsx("div", { className: "ds-Tabs", ...rest, children }) });
}
function SegmentedControlList({ children, ...rest }) {
  return /* @__PURE__ */ jsx("div", { className: "ds-TabsList", role: "tablist", ...rest, children });
}
function SegmentedControlTrigger({ value, children, ...rest }) {
  const ctx = React.useContext(SegmentedControlCtx);
  const selected = ctx.value === value;
  return /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      role: "tab",
      "aria-selected": selected,
      "data-state": selected ? "active" : "inactive",
      className: "ds-TabsTrigger",
      onClick: () => ctx.onChange(value),
      ...rest,
      children
    }
  );
}
function SegmentedControlContent({ value, children, ...rest }) {
  const ctx = React.useContext(SegmentedControlCtx);
  if (ctx.value !== value) return null;
  return /* @__PURE__ */ jsx("div", { className: "ds-TabsContent", role: "tabpanel", ...rest, children });
}
var SegmentedControl = Object.assign(SegmentedControlRoot, {
  List: SegmentedControlList,
  Trigger: SegmentedControlTrigger,
  Content: SegmentedControlContent
});
var Tabs = SegmentedControl;

export {
  SegmentedControl,
  Tabs
};
//# sourceMappingURL=chunk-HNMDZ6EK.js.map