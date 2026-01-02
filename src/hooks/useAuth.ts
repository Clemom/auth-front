import { useState } from "react"
import { authService } from "@/services/auth.service"
import type { RegisterPayload } from "@/services/auth.service"
import type { ApiError } from "@/lib/api"

export function useAuth() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const register = async (payload: RegisterPayload) => {
    setLoading(true)
    setError(null)

    try {
      await authService.register(payload)
    } catch (err) {
      const apiError = err as ApiError
      setError(apiError.message)
    } finally {
      setLoading(false)
    }
  }

  return {
    register,
    loading,
    error,
  }
}
