export interface User {
  id: string
  userName: string
  email: string
  roleIds: string[]
  roleNames: string[]
  permissions: Permission[]
  createdAt: string
  updatedAt: string
}

export interface Role {
  id: string
  name: string
  description: string
  createdAt: string
  updatedAt: string
}

export interface Permission {
  id: string
  name: string
  code: string
  description: string
  category: string
  createdAt: string
  updatedAt: string
}

export interface Menu {
  id: string
  name: string
  path: string
  icon?: string
  parentId?: string
  order: number
  isActive: boolean
  children?: Menu[]
  createdAt: string
  updatedAt: string
}

export interface RoleWithPermissions extends Role {
  permissions: Permission[]
}

export interface LoginRequest {
  userName: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
}

export interface RegisterRequest {
  userName: string
  email: string
  password: string
  roleIds: string[]
}

export interface CreateUserRequest {
  userName: string
  email: string
  password: string
  roleIds: string[]
}

export interface UpdateUserRequest {
  userName?: string
  email?: string
  password?: string
  roleIds?: string[]
}

export interface CreateRoleRequest {
  name: string
  description: string
}

export interface UpdateRoleRequest {
  name?: string
  description?: string
}

export interface AssignPermissionsRequest {
  roleId: string
  permissionIds: string[]
}

export interface CreateMenuRequest {
  name: string
  path: string
  icon?: string
  parentId?: string
  order: number
  isActive: boolean
}

export interface UpdateMenuRequest {
  name?: string
  path?: string
  icon?: string
  parentId?: string
  order?: number
  isActive?: boolean
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  token: string
  newPassword: string
}

export interface ApiError {
  message: string
  errors?: Record<string, string[]>
}
