import React from 'react'
import { Dialog, Transition } from '@headlessui/react'
import { Fragment } from 'react'

interface ModalProps {
  terbuka: boolean
  padaTutup: () => void
  judul: string
  anak: React.ReactNode
  kaki?: React.ReactNode
  ukuran?: 'kecil' | 'sedang' | 'besar'
  bisaDitutupDiLuar?: boolean
}

export const Modal: React.FC<ModalProps> = ({
  terbuka,
  padaTutup,
  judul,
  anak,
  kaki,
  ukuran = 'sedang',
  bisaDitutupDiLuar = true,
}) => {
  const gayaUkuran = {
    kecil: 'max-w-md',
    sedang: 'max-w-lg',
    besar: 'max-w-2xl',
  }

  return (
    <Transition appear show={terbuka} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={bisaDitutupDiLuar ? padaTutup : () => {}}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel
                className={`w-full ${gayaUkuran[ukuran]} transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all`}
              >
                <Dialog.Title
                  as="h3"
                  className="text-lg font-semibold leading-6 text-gray-900 mb-4"
                >
                  {judul}
                </Dialog.Title>
                <div className="mt-2">{anak}</div>
                {kaki && <div className="mt-6 flex justify-end gap-3">{kaki}</div>}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  )
}
