import { Phone } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { buttonClass } from "@/lib/button-class";
import { PhoneNumber, phoneLink } from "./Content";

interface EchIndusButtonProps {
    text?: string;
    to?: string;
    variant?: "solid" | "plain" | "light";
    className?: string;
}

export default function EchIndusButton({ text = "Ask for a Quote", to = "/contact", variant = "solid", className }: EchIndusButtonProps) {
    return <Link to={to} className={buttonClass(variant, className)}>{text}</Link>;
}

/** Calls the office. The number is always written out, so it can also be dialled from another phone. */
export function CallButton({ variant = "solid", children }: { variant?: "solid" | "plain" | "light"; children?: ReactNode }) {
    return (
        <a href={phoneLink(PhoneNumber)} className={buttonClass(variant)}>
            <Phone className="size-6 shrink-0" aria-hidden="true" />
            <span>{children ?? "Call"} <span className="inline-block">{PhoneNumber}</span></span>
        </a>
    );
}
