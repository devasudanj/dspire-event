interface StepperProps {
  steps: string[];
  currentStep: number;
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-5">
      {steps.map((step, index) => {
        const active = index <= currentStep;
        return (
          <div key={step} className="space-y-2">
            <div className={`h-1.5 rounded-full ${active ? 'bg-coral' : 'bg-ink/10'}`} />
            <p className={`text-xs font-semibold ${active ? 'text-ink' : 'text-ink/45'}`}>{step}</p>
          </div>
        );
      })}
    </div>
  );
}
