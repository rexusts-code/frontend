export interface Service {
  id: number
  name: string
  description: string
  price: number
  duration: number
  image?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface CreateServiceRequest {
  name: string
  description: string
  price: number
  duration: number
  image?: string
}

export interface UpdateServiceRequest {
  name?: string
  description?: string
  price?: number
  duration?: number
  image?: string
  is_active?: boolean
}
