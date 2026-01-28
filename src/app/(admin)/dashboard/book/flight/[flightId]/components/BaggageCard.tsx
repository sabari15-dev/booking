interface BaggageCardProps {
  title: string;
  weight: string;
}

export default function BaggageCard({ title, weight }: BaggageCardProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl bg-[#FFF7ED] p-4">
      {/* Title */}
      <p className="text-sm font-medium text-[#0F172A]">
        {title}
      </p>

      {/* Weight */}
      <p className="text-2xl font-bold text-[#0F172A]">
        {weight}
      </p>

      {/* Subtext */}
      <p className="text-sm text-[#4A5565]">
        Per passenger, included in fare
      </p>
    </div>
  );
}
