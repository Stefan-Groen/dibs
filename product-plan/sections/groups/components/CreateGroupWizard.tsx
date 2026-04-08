import { useState } from 'react'
import { X, ArrowRight, ArrowLeft, Check, Link, Copy } from 'lucide-react'
import type { CreateGroupWizardProps, NewGroupData } from '../types'
import { AvatarPicker } from './AvatarPicker'

const EMOJI_OPTIONS = [
  '🚗', '🚙', '🏎️', '🚐', '🛻',
  '🅿️', '🏠', '🏢', '🏫', '🔑',
  '🎒', '💼', '🧰', '🔧', '🛠️',
  '🚲', '🛴', '⛷️', '🏑', '⚽',
  '🎮', '📷', '💻', '🖥️', '📱',
]

const STEPS = ['Name', 'Style', 'Invite']

export function CreateGroupWizard({ isOpen, inviteLink, onClose, onSubmit, onCopyInviteLink }: CreateGroupWizardProps) {
  const [step, setStep] = useState(0)
  const [copied, setCopied] = useState(false)
  const [data, setData] = useState<NewGroupData>({
    name: '',
    emoji: '🚗',
    imageUrl: null,
    color: 'rose',
  })

  if (!isOpen) return null

  const canProceedStep0 = data.name.trim()

  const handleCopy = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink).catch(() => {})
    }
    onCopyInviteLink?.()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = () => {
    onSubmit?.(data)
    setStep(0)
    setData({ name: '', emoji: '🚗', imageUrl: null, color: 'rose' })
    setCopied(false)
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-[60] lg:inset-auto lg:bottom-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-md">
        <div className="bg-white dark:bg-zinc-900 rounded-t-3xl lg:rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 max-h-[85vh] overflow-y-auto">
          {/* Handle bar */}
          <div className="flex justify-center pt-3 pb-1 lg:hidden">
            <div className="w-10 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4">
            <h2
              className="text-lg font-bold text-zinc-900 dark:text-zinc-50"
              style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
            >
              New group
            </h2>
            <button
              onClick={onClose}
              className="p-1.5 -mr-1.5 rounded-lg text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Step indicator */}
          <div className="px-5 pb-4">
            <div className="flex items-center gap-2">
              {STEPS.map((label, i) => (
                <div key={label} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className={`w-full h-1 rounded-full transition-colors ${
                    i <= step ? 'bg-rose-500' : 'bg-zinc-200 dark:bg-zinc-700'
                  }`} />
                  <span className={`text-[10px] font-semibold tracking-wide ${
                    i <= step ? 'text-rose-600 dark:text-rose-400' : 'text-zinc-400 dark:text-zinc-500'
                  }`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Step content */}
          <div className="px-5 pb-6">
            {/* Step 1: Name */}
            {step === 0 && (
              <div>
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2 block">
                  What are you sharing?
                </label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  placeholder="Volkswagen Golf, Meeting Room A, Parking Spot..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-400 transition-all"
                  autoFocus
                />
                <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2">
                  This is what your group will be called.
                </p>
              </div>
            )}

            {/* Step 2: Style */}
            {step === 1 && (
              <AvatarPicker
                emoji={data.emoji}
                imageUrl={data.imageUrl}
                color={data.color}
                onEmojiChange={(emoji) => setData({ ...data, emoji, imageUrl: null })}
                onColorChange={(color) => setData({ ...data, color })}
                onImageUpload={(file) => {
                  const url = URL.createObjectURL(file)
                  setData({ ...data, imageUrl: url })
                }}
                onImageRemove={() => setData({ ...data, imageUrl: null })}
              />
            )}

            {/* Step 3: Invite link */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    <Link className="w-4 h-4 text-zinc-400" strokeWidth={1.5} />
                    Invite link
                  </label>
                  <div className="flex gap-2">
                    <div className="flex-1 px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-500 dark:text-zinc-400 truncate select-all">
                      {inviteLink || 'dibs.app/join/abc123'}
                    </div>
                    <button
                      onClick={handleCopy}
                      className={`px-3 py-2.5 rounded-xl transition-all duration-200 ${
                        copied
                          ? 'bg-emerald-500 text-white scale-95'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                      }`}
                    >
                      {copied ? (
                        <Check className="w-4 h-4" strokeWidth={2} />
                      ) : (
                        <Copy className="w-4 h-4" strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </div>

                <p className="text-sm text-zinc-400 dark:text-zinc-500 text-center py-2">
                  Share this link with anyone you want to invite. You can always find it again in group settings.
                </p>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex items-center gap-3 mt-6">
              {step > 0 && (
                <button
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                  Back
                </button>
              )}

              <div className="flex-1" />

              {step < 2 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={step === 0 && !canProceedStep0}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 active:bg-rose-700 disabled:bg-zinc-200 dark:disabled:bg-zinc-800 text-white disabled:text-zinc-400 dark:disabled:text-zinc-600 text-sm font-semibold transition-colors"
                >
                  Next
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 active:bg-rose-700 text-white text-sm font-semibold transition-colors"
                >
                  <Check className="w-4 h-4" strokeWidth={2} />
                  Create group
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
