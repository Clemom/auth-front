import { api } from "@/lib/api"

export type RegisterPayload = {
  email: string
  password: string
  confirmPassword: string
}

export type RegisterResponse = {
  id: number
  email: string
}

export type LoginPayload = {
  email: string
  password: string
}

export type LoginResponse = {
  token: string
}

async function register(
  payload: RegisterPayload
): Promise<RegisterResponse> {
  return api.post<RegisterResponse>("/register", payload)
}

async function login(
  payload: LoginPayload
): Promise<LoginResponse> {
  return api.post<LoginResponse>("/login", payload)
}

export const authService = {
  register,
  login,
}
