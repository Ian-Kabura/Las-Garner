import { ReactNode } from "react";
import clsx from "clsx";

type SectionProps = {
    id?: string;
    eyebrow?: string;
    title?: string;
    description?: string;
    children: ReactNode;
    className?: string;
};

export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
    return (
        <section id={id} className={clsx("py-20 md:py-28", className)}>
            <div className="container-wide section-grid">
                {(eyebrow || title || description) && (
                    <div className="max-w-2xl space-y-4">
                        {eyebrow && <div className="tag">{eyebrow}</div>}
                        {title && <h2 className="text-4xl font-semibold md:text-5xl">{title}</h2>}
                        {description && <p className="lead">{description}</p>}
                    </div>
                )}
                <div className="grid gap-10 md:gap-14">{children}</div>
            </div>
        </section>
    );
}
