import { apiClient } from './api'
import type {
  Role,
  RoleWithPermissions,
  CreateRoleRequest,
  UpdateRoleRequest,
  AssignPermissionsRequest,
} from '@/types'

export const roleService = {
  async getAll(): Promise<Role[]> {
    const response = await apiClient.get<Role[]>('/roles')
    return response.data
  },

  async getById(id: string): Promise<Role> {
    const response = await apiClient.get<Role>(`/roles/${id}`)
    return response.data
  },

  async getWithPermissions(id: string): Promise<RoleWithPermissions> {
    const response = await apiClient.get<RoleWithPermissions>(`/roles/${id}/permissions`)
    return response.data
  },

  async create(data: CreateRoleRequest): Promise<Role> {
    const response = await apiClient.post<Role>('/roles', data)
    return response.data
  },

  async update(id: string, data: UpdateRoleRequest): Promise<Role> {
    const response = await apiClient.put<Role>(`/roles/${id}`, data)
    return response.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/roles/${id}`)
  },

  async assignPermissions(id: string, data: AssignPermissionsRequest): Promise<void> {
    await apiClient.post(`/roles/${id}/assign-permissions`, {
      roleId: id,
      permissionIds: data.permissionIds
    })
  },
}
