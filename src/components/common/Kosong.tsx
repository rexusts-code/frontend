import { InboxIcon } from '../../icons/indeks'

interface EmptyProps {
  icon?: React.ReactNode
  title: string
  message?: string
  action?: React.ReactNode
}

export function Empty({ icon, title, message, action }: EmptyProps) {
  return (
    <div className="text-center py-12 px-4">
      {icon || <InboxIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      {message && <p className="text-gray-500 mb-4">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
