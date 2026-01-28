export default function NeedHelp() {
    return (
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-3">
          Need Help?
        </h3>
  
        <p className="text-sm text-[#6A7282] mb-4">
          Contact our support team for any assistance.
        </p>
  
        <div className="flex flex-col gap-2">
          <button className="rounded-lg border border-[#EF7D05] px-4 py-2 text-sm text-[#EF7D05] hover:bg-orange-50">
            Call Support
          </button>
  
          <button className="rounded-lg bg-[#EF7D05] px-4 py-2 text-sm text-white hover:bg-[#e06f00]">
            Email Support
          </button>
        </div>
      </div>
    );
  }
  