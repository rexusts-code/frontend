import { client } from './klien'

export function uploadImage(file: File, folder?: string) {
  const formData = new FormData()
  formData.append('image', file)
  if (folder) formData.append('folder', folder)

  return client.post('/upload/image', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

export function uploadFile(file: File, folder?: string) {
  const formData = new FormData()
  formData.append('file', file)
  if (folder) formData.append('folder', folder)

  return client.post('/upload/file', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}

export function uploadMultiple(files: File[], folder?: string) {
  const formData = new FormData()
  files.forEach((file) => formData.append('files[]', file))
  if (folder) formData.append('folder', folder)

  return client.post('/upload/multiple', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
}
