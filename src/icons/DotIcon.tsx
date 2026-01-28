interface DotIconProps {
  color: string;       // REQUIRED
  className?: string;  // OPTIONAL
}

export default function DotIcon({ color, className }: DotIconProps) {
  return (
    <div
      className={`w-9 h-9 rounded-full flex items-center justify-center ${className || ""}`}
      style={{
        backgroundColor: `${color}20`, // opacity background
      }}
    >
      <div
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}