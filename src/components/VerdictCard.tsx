interface VerdictCardProps {
  conclusion: string;
  explication: string;
}

export default function VerdictCard({ conclusion, explication }: VerdictCardProps) {
  return (
    <div className="bg-brand-50 border-2 border-brand-500 rounded-xl shadow-sm p-8 text-center space-y-4">
      <div className="flex justify-center">
        <svg
          className="w-12 h-12 text-brand-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 3v1.5M12 19.5V21M4.219 4.219l1.061 1.061M17.72 17.72l1.06 1.06M3 12h1.5M19.5 12H21M4.219 19.781l1.061-1.061M17.72 6.28l1.06-1.06"
          />
          <circle cx="12" cy="12" r="4" strokeWidth={1.5} />
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-brand-900">{conclusion}</h3>
      <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto">
        {explication}
      </p>
    </div>
  );
}
