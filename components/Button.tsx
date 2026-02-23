import Link from "next/link";
import clsx from "clsx";
import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary";

type CommonProps = {
    children: ReactNode;
    variant?: ButtonVariant;
    className?: string;
};

type ButtonAsButton = CommonProps & {
    href?: undefined;
    type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
    onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
};

type ButtonAsLink = CommonProps & {
    href: string;
    target?: AnchorHTMLAttributes<HTMLAnchorElement>["target"];
};

const baseStyles = "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const variantStyles: Record<ButtonVariant, string> = {
    primary: "bg-brand-azure text-white hover:bg-[#0a63c0] focus-visible:outline-brand-azure",
    secondary: "border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:outline-brand-azure"
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
    const { children, variant = "primary", className } = props;
    const classes = clsx(baseStyles, variantStyles[variant], className);

    if ("href" in props && props.href) {
        return (
            <Link href={props.href} className={classes} target={props.target}>
                {children}
            </Link>
        );
    }

    return (
        <button type={props.type ?? "button"} className={classes} onClick={props.onClick}>
            {children}
        </button>
    );
}
