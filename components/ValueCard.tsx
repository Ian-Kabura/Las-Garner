type ValueCardProps = {
    title: string;
    description: string;
};

export function ValueCard({ title, description }: ValueCardProps) {
    return (
        <div className="card-surface h-full space-y-3">
            <h3 className="text-xl font-semibold text-brand-navy">{title}</h3>
            <p className="text-gray-700">{description}</p>
        </div>
    );
}
