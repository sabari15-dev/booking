export default function NeedHelp() {
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-4">
      <h3 className="text-lg font-semibold text-[#101828]">
        Need Help?
      </h3>

      <p className="text-sm text-[#4A5565]">
        Contact our support team for any queries or assistance.
      </p>

      <div className="space-y-2">
        <button className="w-full rounded-lg border border-[#E5E7EB] py-2 text-sm hover:bg-gray-50">
          Call Support
        </button>

        <button className="w-full rounded-lg border border-[#E5E7EB] py-2 text-sm hover:bg-gray-50">
          Email Support
        </button>
      </div>
    </div>
  );
}
