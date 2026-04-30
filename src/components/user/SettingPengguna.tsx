import { useState } from 'react'
import { Switch } from '@headlessui/react'
import { BellIcon, MoonIcon, GlobeAltIcon } from '@heroicons/react/24/outline'

interface UserSetting {
  emailNotif: boolean
  smsNotif: boolean
  pushNotif: boolean
  darkMode: boolean
  language: 'id' | 'en'
}

interface UserSettingProps {
  settings?: UserSetting
  onUpdate?: (settings: UserSetting) => void
}

export function UserSetting({ settings, onUpdate }: UserSettingProps) {
  const [localSettings, setLocalSettings] = useState<UserSetting>(
    settings || {
      emailNotif: true,
      smsNotif: false,
      pushNotif: true,
      darkMode: false,
      language: 'id',
    }
  )

  const handleChange = (key: keyof UserSetting, value: boolean | string) => {
    const updated = { ...localSettings, [key]: value }
    setLocalSettings(updated)
    onUpdate?.(updated)
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Pengaturan</h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium text-gray-500 uppercase mb-3">Notifikasi</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BellIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Email Notification</p>
                  <p className="text-xs text-gray-500">Terima update via email</p>
                </div>
              </div>
              <Switch
                checked={localSettings.emailNotif}
                onChange={(checked: boolean) => handleChange('emailNotif', checked)}
                className={`${localSettings.emailNotif ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
              >
                <span className={`${localSettings.emailNotif ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
              </Switch>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BellIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">SMS Notification</p>
                  <p className="text-xs text-gray-500">Terima update via SMS</p>
                </div>
              </div>
              <Switch
                checked={localSettings.smsNotif}
                onChange={(checked: boolean) => handleChange('smsNotif', checked)}
                className={`${localSettings.smsNotif ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
              >
                <span className={`${localSettings.smsNotif ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
              </Switch>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <BellIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Push Notification</p>
                  <p className="text-xs text-gray-500">Terima push notification</p>
                </div>
              </div>
              <Switch
                checked={localSettings.pushNotif}
                onChange={(checked: boolean) => handleChange('pushNotif', checked)}
                className={`${localSettings.pushNotif ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
              >
                <span className={`${localSettings.pushNotif ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
              </Switch>
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-sm font-medium text-gray-500 uppercase mb-3">Tampilan</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MoonIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Dark Mode</p>
                  <p className="text-xs text-gray-500">Tema gelap</p>
                </div>
              </div>
              <Switch
                checked={localSettings.darkMode}
                onChange={(checked: boolean) => handleChange('darkMode', checked)}
                className={`${localSettings.darkMode ? 'bg-blue-600' : 'bg-gray-200'} relative inline-flex h-6 w-11 items-center rounded-full transition-colors`}
              >
                <span className={`${localSettings.darkMode ? 'translate-x-6' : 'translate-x-1'} inline-block h-4 w-4 transform rounded-full bg-white transition-transform`} />
              </Switch>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <GlobeAltIcon className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Bahasa</p>
                  <p className="text-xs text-gray-500">Pilih bahasa</p>
                </div>
              </div>
              <select
                value={localSettings.language}
                onChange={(e) => handleChange('language', e.target.value)}
                className="rounded-md border border-gray-300 px-3 py-1 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="id">Bahasa Indonesia</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
