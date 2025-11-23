import React from 'react'
import { Alert } from 'react-bootstrap'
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
      <Alert variant="danger" className="m-4">
        <Alert.Heading>Yetkisiz Erişim</Alert.Heading>
        <p>Bu sayfaya erişim yetkiniz bulunmamaktadır.</p>
      </Alert>
    )
  }

  return <>{children}</>
}
