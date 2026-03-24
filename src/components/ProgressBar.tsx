import { Check } from "lucide-react";

const STEPS = [
  { num: 1, label: "Événement" },
  { num: 2, label: "Services" },
  { num: 3, label: "Détails" },
  { num: 4, label: "Contact" },
];

interface ProgressBarProps {
  currentStep: number;
}

const ProgressBar = ({ currentStep }: ProgressBarProps) => {
  return (
    <div className="w-full max-w-lg mx-auto mb-8">
      <div className="flex items-center justify-between">
        {STEPS.map((step, i) => (
          <div key={step.num} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold font-body transition-all duration-300 ${
                  currentStep > step.num
                    ? "bg-primary text-primary-foreground"
                    : currentStep === step.num
                    ? "bg-accent text-accent-foreground shadow-gold"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {currentStep > step.num ? <Check className="w-5 h-5" /> : step.num}
              </div>
              <span className={`mt-1.5 text-xs font-body font-medium transition-colors ${
                currentStep >= step.num ? "text-foreground" : "text-muted-foreground"
              }`}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 mx-2 h-0.5 mt-[-18px]">
                <div className={`h-full rounded-full transition-all duration-500 ${
                  currentStep > step.num ? "bg-primary" : "bg-border"
                }`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
