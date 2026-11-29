import * as React from 'react';

declare const Checkbox: React.ForwardRefExoticComponent<{
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    label?: React.ReactNode;
    size?: "sm" | "md";
    className?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "size" | "checked"> & React.RefAttributes<HTMLInputElement>>;

export { Checkbox };
