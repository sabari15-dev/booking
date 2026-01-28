"use client";

interface Step {
  id: number;
  title: string;
  subtitle: string;
}

const STEPS: Step[] = [
  { id: 1, title: "Select Type", subtitle: "Choose booking type" },
  { id: 2, title: "Select Employees", subtitle: "Choose travelers" },
  { id: 3, title: "Enter Details", subtitle: "Booking information" },
  { id: 4, title: "Review & Confirm", subtitle: "Finalize booking" },
];

interface AdminBookingFlowProps {
  currentStep: number;
}

export default function AdminBookingFlow({
  currentStep,
}: AdminBookingFlowProps) {
  return (
    <div className="w-full rounded-2xl border border-[#E5E7EB] bg-white px-6 py-4 shadow-sm overflow-x-auto">
      <div className="flex items-center justify-between min-w-[900px]">
        {STEPS.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <div key={step.id} className="flex items-center gap-4">
              {/* STEP */}
              <div className="flex items-center gap-3">
                {/* CIRCLE */}
                <div
                  className={`
                    flex items-center justify-center h-10 w-10 rounded-full
                    text-sm font-semibold
                    ${
                      isActive
                        ? "bg-[#EF7D05] text-white"
                        : isCompleted
                        ? "bg-[#ECFDF5] text-[#16A9A7]"
                        : "bg-[#F3F4F6] text-[#6A7282]"
                    }
                  `}
                >
                  {isCompleted ? "✓" : step.id}
                </div>

                {/* TEXT */}
                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-[#101828]">
                    {step.title}
                  </p>
                  <p className="text-xs text-[#6A7282]">
                    {step.subtitle}
                  </p>
                </div>
              </div>

              {/* ARROW */}
              {index < STEPS.length - 1 && (
                <div className="flex items-center gap-2">
                  {/* LINE */}
                  <svg width="20" height="2" viewBox="0 0 20 2" fill="none">
                    <path
                      d="M1 1H19"
                      stroke="#D0D5DD"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* CHEVRON */}
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                    <path
                      d="M1 1L7 7L1 13"
                      stroke="#D0D5DD"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
