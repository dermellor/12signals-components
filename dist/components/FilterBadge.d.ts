import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';

type FilterBadgeProps = {
    label: React.ReactNode;
    active: boolean;
    removable?: boolean;
    onToggle: () => void;
    onEdit?: () => void;
    onRemove?: () => void;
    variant?: "default" | "add" | "subtle";
    size?: "sm" | "md";
    toggleAriaLabel?: string;
    editAriaLabel?: string;
    removeAriaLabel?: string;
    children?: React.ReactNode;
};
/**
 * Kriterien-Filter-Tag (Pill) für die FilterBar.
 *
 * Zweck: Darstellen und Umschalten einzelner Filter-Kriterien eines
 * Datensatzes (z. B. "nur aktive Ads" auf der Ads-Seite). Verwendet
 * innerhalb von FilterBar — auch als SystemBadge für fertige,
 * an-/abwählbare Kriterien.
 *
 * Abgrenzung: Segmentierung seitenfüllenden Contents (Feed, Board,
 * Liste) → SegmentedControl, nicht FilterBadge. Navigation zwischen
 * Bereichen → TabNav.
 */
declare function FilterBadge({ label, active, removable, onToggle, onEdit, onRemove, variant, size, toggleAriaLabel, editAriaLabel, removeAriaLabel, children, }: FilterBadgeProps): react_jsx_runtime.JSX.Element;

export { FilterBadge };
