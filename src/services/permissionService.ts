import { apiClient } from './api'
import type { Permission } from '@/types'

export const permissionService = {
  async getAll(): Promise<Permission[]> {
    const response = await apiClient.get<Permission[]>('/permissions')
    return response.data
  },

  async getByCategory(category: string): Promise<Permission[]> {
    const response = await apiClient.get<Permission[]>(`/permissions/category/${category}`)
    return response.data
  },
}
