export default function Credit() {
  return (
    <div className="flex items-center gap-2 bg-[#E9FFF7] rounded-full px-3 py-1.5">
      
      {/* Icon container */}
      <div className="w-6 h-6 rounded-lg flex items-center justify-center">
        <img 
          src="/icons/credit-icon.svg" 
          alt="Credit Icon" 
          className="w-3.5 h-3.5"
        />
      </div>

      {/* Label */}
      <span className="text-[#00A67A] text-xs font-medium">
        Credit
      </span>
    </div>
  );
}
