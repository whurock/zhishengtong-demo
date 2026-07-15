import { Check } from 'lucide-react'
import type { WorkflowStatus } from '../data/mockData'

const steps: { key: WorkflowStatus; label: string }[] = [
  { key: 'submitted', label: '提交' },
  { key: 'reviewing', label: '预审查' },
  { key: 'feedback', label: '反馈' },
  { key: 'revision', label: '修订' },
  { key: 'completed', label: '完成' },
]

const statusOrder: WorkflowStatus[] = ['submitted', 'reviewing', 'feedback', 'revision', 'completed']

interface Props {
  current: WorkflowStatus
  compact?: boolean
}

export default function WorkflowTracker({ current, compact }: Props) {
  const currentIdx = statusOrder.indexOf(current)

  return (
    <div className={`flex items-center ${compact ? 'gap-1' : 'gap-0'}`}>
      {steps.map((step, idx) => {
        const done = idx < currentIdx
        const active = idx === currentIdx
        return (
          <div key={step.key} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`rounded-full flex items-center justify-center transition-all ${
                  compact ? 'w-6 h-6' : 'w-8 h-8'
                } ${
                  done
                    ? 'bg-emerald-500 text-white'
                    : active
                      ? 'bg-brand-500 text-white ring-4 ring-brand-100'
                      : 'bg-slate-100 text-slate-400'
                }`}
              >
                {done ? (
                  <Check className={compact ? 'w-3 h-3' : 'w-4 h-4'} />
                ) : (
                  <span className={`font-medium ${compact ? 'text-[10px]' : 'text-xs'}`}>{idx + 1}</span>
                )}
              </div>
              <span
                className={`mt-1.5 whitespace-nowrap ${
                  compact ? 'text-[10px]' : 'text-xs'
                } ${active ? 'text-brand-600 font-medium' : done ? 'text-emerald-600' : 'text-slate-400'}`}
              >
                {step.label}
              </span>
            </div>
            {idx < steps.length - 1 && (
              <div
                className={`h-0.5 mx-2 mb-5 ${compact ? 'w-8' : 'w-16'} ${
                  idx < currentIdx ? 'bg-emerald-400' : 'bg-slate-200'
                }`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
