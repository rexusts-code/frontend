import { MagnifyingGlassIcon, FunnelIcon } from '../../icons/indeks'

interface SearchFilterProps {
  searchPlaceholder?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  filterOptions?: { value: string; label: string }[]
  filterValue?: string
  onFilterChange?: (value: string) => void
  onFilterClick?: () => void
}

export function SearchFilter({
  searchPlaceholder = 'Cari...',
  searchValue,
  onSearchChange,
  filterOptions,
  filterValue,
  onFilterChange,
  onFilterClick,
}: SearchFilterProps) {
  return (
    <div className="flex gap-2">
      <div className="relative flex-1">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {filterOptions ? (
        <select
          value={filterValue}
          onChange={(e) => onFilterChange?.(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          {filterOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        onFilterClick && (
          <button
            onClick={onFilterClick}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <FunnelIcon className="w-5 h-5 text-gray-600" />
            Filter
          </button>
        )
      )}
    </div>
  )
}
