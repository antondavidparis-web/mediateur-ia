interface AdviceCardProps {
  name: string;
  conseils: string[];
  variant: "A" | "B";
}

export default function AdviceCard({ name, conseils, variant }: AdviceCardProps) {
  const borderColor = variant === "A" ? "border-personA-main" : "border-personB-main";
  const nameColor = variant === "A" ? "text-personA-main" : "text-personB-main";

  return (
    <div className={`bg-white border ${borderColor} rounded-xl shadow-sm p-6 space-y-3`}>
      <h4 className={`text-lg font-semibold ${nameColor}`}>
        Conseils pour {name}
      </h4>
      <ul className="space-y-2">
        {conseils.map((c, i) => (
          <li key={i} className="flex gap-3 text-sm text-gray-600">
            <span className="text-brand-500 font-bold shrink-0">{i + 1}.</span>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}
