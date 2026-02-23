type TimelineStep = {
    title: string;
    description: string;
};

type TimelineProps = {
    steps: TimelineStep[];
};

export function Timeline({ steps }: TimelineProps) {
    return (
        <ol className="relative border-l border-brand-azure/70 pl-6 space-y-10">
            {steps.map((step, index) => (
                <li key={step.title} className="relative">
                    <span className="absolute -left-[10px] flex h-5 w-5 items-center justify-center rounded-full bg-white ring-4 ring-white">
                        <span className="h-3 w-3 rounded-full bg-brand-azure" />
                    </span>
                    <div className="card-surface">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Step {index + 1}</p>
                        <h3 className="mt-2 text-xl font-semibold text-brand-navy">{step.title}</h3>
                        <p className="mt-3 text-gray-700">{step.description}</p>
                    </div>
                </li>
            ))}
        </ol>
    );
}
