import React from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { ShieldAlert } from 'lucide-react'
import { usePermission } from '@/hooks/usePermission'

interface PermissionGuardProps {
  permission: string | string[]
  fallback?: React.ReactNode
  requireAll?: boolean
  children: React.ReactNode
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({
  permission,
  fallback,
  requireAll = false,
  children
}) => {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermission()

  const hasAccess = Array.isArray(permission)
    ? requireAll
      ? hasAllPermissions(permission)
      : hasAnyPermission(permission)
    : hasPermission(permission)

  if (!hasAccess) {
    return fallback ? <>{fallback}</> : (
      <Alert variant="destructive" className="m-4">
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>Yetkisiz Erişim</AlertTitle>
        <AlertDescription>Bu sayfaya erişim yetkiniz bulunmamaktadır.</AlertDescription>
      </Alert>
    )
  }

  return <>{children}</>
}
