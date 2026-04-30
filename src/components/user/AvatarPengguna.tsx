interface UserAvatarProps {
  name: string
  src?: string
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
}

export function UserAvatar({ name, src, size = 'md', onClick }: UserAvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-16 h-16 text-xl',
  }

  const initials = name.charAt(0).toUpperCase()

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClasses[size]} rounded-full object-cover ${onClick ? 'cursor-pointer hover:opacity-80' : ''}`}
        onClick={onClick}
      />
    )
  }

  return (
    <div
      className={`${sizeClasses[size]} rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold ${onClick ? 'cursor-pointer hover:opacity-80' : ''}`}
      onClick={onClick}
    >
      {initials}
    </div>
  )
}
