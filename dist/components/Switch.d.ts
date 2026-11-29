import * as React from 'react';

declare const Switch: React.ForwardRefExoticComponent<{
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    disabled?: boolean;
    label?: React.ReactNode;
    className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "onChange" | "checked"> & {
    children?: React.ReactNode;
} & React.RefAttributes<HTMLButtonElement>>;

export { Switch };
