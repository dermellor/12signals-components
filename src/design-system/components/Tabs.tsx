import * as React from "react";

/**
 * Segmented Control: segmentiert seitenfüllenden Content.
 *
 * Zweck: Filter oder Segmentierung des Contents darunter (Feed, Board,
 * Liste, Formularabschnitt), z. B. "Alle | Produkt | Marketing" auf einem
 * Feed oder "Story | Incident" in einem Issue-Dialog. Optional beginnt
 * die Liste mit einem "Alle"-Eintrag, der die Auswahl aufhebt.
 *
 * Abgrenzung:
 * - Navigation zwischen Bereichen/Unterseiten ("Wo lande ich", viele oder
 *   lange Einträge, Unterstrich-Optik) → TabNav.
 * - An- und abwählbare Kriterien-Filter eines Datensatzes (Tags mit
 *   Editor, wie auf der Ads-Seite) → FilterBar / FilterBadge.
 *
 * Die CSS-Klassen heißen historisch `ds-Tabs*`; nur der Component-Name
 * wurde in SegmentedControl umbenannt.
 */

type SegmentedControlContextType = {
  value: string;
  onChange: (v: string) => void;
};
const SegmentedControlCtx = React.createContext<SegmentedControlContextType | null>(null);

type SegmentedControlRootProps = {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

function SegmentedControlRoot({ value, defaultValue, onValueChange, children, className, ...rest }: SegmentedControlRootProps) {
  const [internal, setInternal] = React.useState(defaultValue || "");
  const isControlled = value !== undefined;
  const current = isControlled ? (value as string) : internal;
  const set = (v: string) => {
    if (!isControlled) setInternal(v);
    onValueChange?.(v);
  };
  return (
    <SegmentedControlCtx.Provider value={{ value: current, onChange: set }}>
      <div className={["ds-Tabs", className].filter(Boolean).join(" ")} {...rest}>{children}</div>
    </SegmentedControlCtx.Provider>
  );
}

type SegmentedControlListProps = React.HTMLAttributes<HTMLDivElement>;

function SegmentedControlList({ children, className, ...rest }: SegmentedControlListProps) {
  return <div className={["ds-TabsList", className].filter(Boolean).join(" ")} role="tablist" {...rest}>{children}</div>;
}

type SegmentedControlTriggerProps = {
  value: string;
  children?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

function SegmentedControlTrigger({ value, children, className, ...rest }: SegmentedControlTriggerProps) {
  const ctx = React.useContext(SegmentedControlCtx)!;
  const selected = ctx.value === value;
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      data-state={selected ? "active" : "inactive"}
      className={["ds-TabsTrigger", className].filter(Boolean).join(" ")}
      onClick={() => ctx.onChange(value)}
      {...rest}
    >
      {children}
    </button>
  );
}

type SegmentedControlContentProps = {
  value: string;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;

function SegmentedControlContent({ value, children, className, ...rest }: SegmentedControlContentProps) {
  const ctx = React.useContext(SegmentedControlCtx)!;
  if (ctx.value !== value) return null;
  return <div className={["ds-TabsContent", className].filter(Boolean).join(" ")} role="tabpanel" {...rest}>{children}</div>;
}

export const SegmentedControl = Object.assign(SegmentedControlRoot, {
  List: SegmentedControlList,
  Trigger: SegmentedControlTrigger,
  Content: SegmentedControlContent,
});

/** @deprecated Alias für SegmentedControl (Übergangsname, wird entfernt). */
export const Tabs = SegmentedControl;
