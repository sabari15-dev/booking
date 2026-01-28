export default function Debit() {
  return (
    <div className="flex items-center gap-2 bg-[#FFF4E5] rounded-full px-3 py-1.5">
      
      {/* Icon container */}
      <div className="w-6 h-6 rounded-lg flex items-center justify-center">
        <img 
          src="/icons/debit-icon.svg" 
          alt="Debit Icon" 
          className="w-3.5 h-3.5"
        />
      </div>

      {/* Label */}
      <span className="text-[#EF7D05] text-xs font-medium">
        Debit
      </span>
    </div>
  );
}
