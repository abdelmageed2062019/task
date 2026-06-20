interface StepperProps {
  value: number
  onChange: (nextValue: number) => void
  min?: number
}

export default function Stepper({
  value,
  onChange,
  min = 0,
}: StepperProps) {
  return (
    <div className="inline-flex items-center">
      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-base text-slate-500 transition disabled:cursor-not-allowed disabled:opacity-50 font-semibold"
      >
        -
      </button>
      <span className="flex h-8 min-w-8 items-center justify-center px-1 text-base font-semibold text-slate-700">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-base text-slate-500 transition font-semibold"
      >
        +
      </button>
    </div>
  )
}
