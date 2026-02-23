type ServiceCardProps = {
    title: string;
    description: string;
    audience: string;
    outcomes: string[];
    cta?: string;
};

export function ServiceCard({ title, description, audience, outcomes, cta }: ServiceCardProps) {
    return (
        <div className="card-surface flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="tag">Service</p>
                    <h3 className="mt-3 text-2xl font-semibold text-brand-navy">{title}</h3>
                </div>
                <span className="text-sm font-medium text-brand-azure">{cta ?? "Partner with us"}</span>
            </div>
            <p className="text-gray-700">{description}</p>
            <div className="grid gap-2 text-sm text-gray-700">
                <div>
                    <span className="font-semibold text-brand-navy">Who it's for: </span>
                    <span>{audience}</span>
                </div>
                <div>
                    <span className="font-semibold text-brand-navy">Key outcomes:</span>
                    <ul className="mt-2 space-y-2 list-disc list-inside text-gray-700">
                        {outcomes.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
