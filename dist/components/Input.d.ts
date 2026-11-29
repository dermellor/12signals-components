import * as React from 'react';

declare const Input: React.ForwardRefExoticComponent<{
    size?: "sm" | "md" | "lg";
    invalid?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & React.RefAttributes<HTMLInputElement>>;

export { Input };
