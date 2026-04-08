'use client'

import { useState, useRef } from 'react'
import { ImagePlus, Trash2 } from 'lucide-react'
import type { GroupColor } from '@/app/_lib/groups/types'
import { COLOR_MAP } from './GroupAvatar'

export const EMOJI_OPTIONS = [
  '🚗', '🚙', '🏎️', '🚐', '🛻',
  '🅿️', '🏠', '🏢', '🏫', '🔑',
  '🎒', '💼', '🧰', '🔧', '🛠️',
  '🚲', '🛴', '⛷️', '🏑', '⚽',
  '🎮', '📷', '💻', '🖥️', '📱',
]

const COLORS: GroupColor[] = ['rose', 'sky', 'emerald', 'amber', 'violet', 'indigo', 'teal', 'orange']

const COLOR_SWATCH: Record<GroupColor, string> = {
  rose: 'bg-rose-500', sky: 'bg-sky-500', emerald: 'bg-emerald-500', amber: 'bg-amber-500',
  violet: 'bg-violet-500', indigo: 'bg-indigo-500', teal: 'bg-teal-500', orange: 'bg-orange-500',
}

type Mode = 'emoji' | 'photo'

interface AvatarPickerProps {
  emoji: string
  imageUrl: string | null
  color: GroupColor
  onEmojiChange: (emoji: string) => void
  onColorChange: (color: GroupColor) => void
  onImageUpload: (file: File) => void
  onImageRemove: () => void
}

export function AvatarPicker({
  emoji,
  imageUrl,
  color,
  onEmojiChange,
  onColorChange,
  onImageUpload,
  onImageRemove,
}: AvatarPickerProps) {
  const [mode, setMode] = useState<Mode>(imageUrl ? 'photo' : 'emoji')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const selectedColorClasses = COLOR_MAP[color] || COLOR_MAP.rose

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImageUpload(file)
      setMode('photo')
    }
  }

  return (
    <div>
      <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3 block">
        Group picture
      </label>

      {/* Segmented toggle */}
      <div className="relative flex bg-zinc-100 dark:bg-zinc-800 rounded-xl p-1 mb-4">
        <div
          className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white dark:bg-zinc-700 rounded-lg shadow-sm transition-transform duration-200 ease-out"
          style={{ transform: mode === 'photo' ? 'translateX(calc(100% + 8px))' : 'translateX(0)' }}
        />
        <button
          onClick={() => setMode('emoji')}
          className={`relative z-10 flex-1 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
            mode === 'emoji'
              ? 'text-zinc-900 dark:text-zinc-100'
              : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          Emoji
        </button>
        <button
          onClick={() => setMode('photo')}
          className={`relative z-10 flex-1 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
            mode === 'photo'
              ? 'text-zinc-900 dark:text-zinc-100'
              : 'text-zinc-500 dark:text-zinc-400'
          }`}
        >
          Photo
        </button>
      </div>

      {mode === 'emoji' && (
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-2 justify-items-center">
            {EMOJI_OPTIONS.map((e) => (
              <button
                key={e}
                onClick={() => onEmojiChange(e)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${
                  emoji === e
                    ? `${selectedColorClasses.bg} ring-2 ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 ring-zinc-900 dark:ring-zinc-100 scale-110`
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:scale-105'
                }`}
              >
                {e}
              </button>
            ))}
          </div>

          <div>
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3 block">
              Pick a color
            </label>
            <div className="flex items-center gap-2.5 flex-wrap">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => onColorChange(c)}
                  aria-label={`Color ${c}`}
                  className={`w-10 h-10 rounded-xl ${COLOR_SWATCH[c]} transition-all ${
                    color === c
                      ? 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 ring-zinc-900 dark:ring-zinc-100 scale-110'
                      : 'hover:scale-105'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {mode === 'photo' && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {imageUrl ? (
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden ring-1 ring-zinc-200 dark:ring-zinc-700 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm font-medium text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 transition-colors text-left"
                >
                  Change photo
                </button>
                <button
                  onClick={onImageRemove}
                  className="flex items-center gap-1.5 text-sm text-zinc-400 dark:text-zinc-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-2 w-full py-8 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-600 text-zinc-400 dark:text-zinc-500 hover:border-rose-300 dark:hover:border-rose-500/40 hover:text-rose-500 dark:hover:text-rose-400 transition-colors"
            >
              <ImagePlus className="w-6 h-6" strokeWidth={1.5} />
              <span className="text-sm font-medium">Upload a photo</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
