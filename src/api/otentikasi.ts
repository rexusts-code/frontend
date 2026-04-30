import { client } from './klien'

export interface GoogleLoginRequest {
  token: string;
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  password_confirmation: string
  phone?: string
}

export interface ForgotRequest {
  email: string
}

export interface ResetRequest {
  token: string
  email: string
  password: string
}

export interface VerifyEmailRequest {
  token: string
  email: string
}

export function login(data: LoginRequest) {
  return client.post('/login', data)
}

export function googleLogin(data: GoogleLoginRequest) {
  return client.post('/google', data)
}

export function googleRegister(data: GoogleLoginRequest) {
  return client.post('/google-register', data)
}

export function register(data: RegisterRequest) {
  return client.post('/register', data)
}

export function logout() {
  return client.post('/logout')
}

export function forgotPassword(data: ForgotRequest) {
  return client.post('/forgot-password', data)
}

export function resetPassword(data: ResetRequest) {
  return client.post('/reset-password', data)
}

export function getMe() {
  return client.get('/me')
}

export function verifyEmail(data: VerifyEmailRequest) {
  return client.get('/verify-email', { params: data })
}

export function resendVerification() {
  return client.post('/resend-verification')
}
