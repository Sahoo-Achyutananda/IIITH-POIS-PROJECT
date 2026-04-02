import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Accordion({ title, subtitle,subItems }) {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const handleNavigate = (l) => {
    if (l) navigate(l)
  }

  return (
    <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--bg)] transition-all duration-300 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow)]">
      <div
        className="group flex cursor-pointer items-start justify-between gap-4 p-5"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex-1 text-left">
          <h3 className="m-0 text-lg font-semibold text-[var(--text-h)]">{title}</h3>
          <p className="mt-1 text-sm text-[var(--text)]/80">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`inline-block text-lg text-[var(--accent)] transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
            aria-hidden="true"
          >
            ›
          </span>
        </div>
      </div>

      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen
            ? 'grid-rows-[1fr] border-t border-[var(--border)] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          {subItems && subItems.length > 0 ? (
            <div className="space-y-3 p-4">
              {subItems.map((subItem, idx) => (
                <button
                  type="button"
                  key={idx}
                  className="w-full rounded-md border border-[var(--border)] bg-[var(--social-bg)] p-3 text-left transition-all duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)]/30"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNavigate(subItem.link)
                  }}
                >
                  <p className="m-0 text-sm font-medium text-[var(--text-h)]">{subItem.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text)]/80">
                    {subItem.description}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <p className="p-4 text-sm text-[var(--text)]/80">No sub-items yet</p>
          )}
        </div>
      </div>
    </div>
  )
}
