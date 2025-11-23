import { useAuthStore } from '@/store/authStore'

export const usePermission = () => {
  const { user } = useAuthStore()

  const hasPermission = (permissionCode: string): boolean => {
    if (!user?.permissions) return false
    return user.permissions.some(p => p.code === permissionCode)
  }

  const hasAnyPermission = (permissionCodes: string[]): boolean => {
    if (!user?.permissions) return false
    return permissionCodes.some(code => hasPermission(code))
  }

  const hasAllPermissions = (permissionCodes: string[]): boolean => {
    if (!user?.permissions) return false
    return permissionCodes.every(code => hasPermission(code))
  }

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    permissions: user?.permissions || []
  }
}
