import React from 'react'
import ReactSelect, { type SingleValue, type MultiValue, type ActionMeta } from 'react-select'

interface OpsiSelect {
  value: string | number
  label: string
  isDisabled?: boolean
}

interface SelectProps {
  label?: string
  options: OpsiSelect[]
  value: OpsiSelect | null
  onChange: (newValue: SingleValue<OpsiSelect> | MultiValue<OpsiSelect>, actionMeta: ActionMeta<OpsiSelect>) => void
  placeholder?: string
  isDisabled?: boolean
  error?: string
  isMulti?: boolean
  className?: string
}

export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Pilih opsi',
  isDisabled = false,
  error,
  isMulti = false,
  className = '',
}) => {
  const customStyles = {
    control: (base: Record<string, unknown>) => ({
      ...base,
      borderColor: error ? '#ef4444' : '#d1d5db',
      borderRadius: '0.5rem',
      fontSize: '0.875rem',
      '&:hover': {
        borderColor: error ? '#ef4444' : '#9ca3af',
      },
    }),
  }

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <ReactSelect
        value={value}
        onChange={onChange}
        options={options}
        isDisabled={isDisabled}
        isMulti={isMulti}
        placeholder={placeholder}
        styles={customStyles}
      />
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  )
}
