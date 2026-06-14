'use client'

interface FormFieldProps {
  label: string
  name: string
  type?: string
  value: string | number | boolean | null | undefined
  onChange: (name: string, value: string | boolean) => void
  placeholder?: string
  required?: boolean
  textarea?: boolean
  select?: boolean
  options?: { value: string; label: string }[]
  yesno?: boolean
}

export function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  textarea,
  select,
  options,
  yesno,
}: FormFieldProps) {
  const base =
    'w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white'

  if (yesno) {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <div className="flex gap-4">
          {['Yes', 'No'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name={name}
                value={opt}
                checked={value === (opt === 'Yes')}
                onChange={() => onChange(name, opt === 'Yes' ? 'true' : 'false')}
                className="accent-red-600"
              />
              <span className="text-sm text-gray-700">{opt}</span>
            </label>
          ))}
        </div>
      </div>
    )
  }

  if (select && options) {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <select
          name={name}
          value={(value as string) ?? ''}
          onChange={(e) => onChange(name, e.target.value)}
          className={base}
        >
          <option value="">Select...</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    )
  }

  if (textarea) {
    return (
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <textarea
          name={name}
          value={(value as string) ?? ''}
          onChange={(e) => onChange(name, e.target.value)}
          placeholder={placeholder}
          rows={4}
          className={base}
        />
      </div>
    )
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={type === 'number' ? ((value as number) ?? '') : ((value as string) ?? '')}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        className={base}
      />
    </div>
  )
}
