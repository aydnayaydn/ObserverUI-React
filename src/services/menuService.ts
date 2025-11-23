import { apiClient } from './api'
import type { Menu, CreateMenuRequest, UpdateMenuRequest } from '@/types'

export const menuService = {
  async getAll(): Promise<Menu[]> {
    const response = await apiClient.get<Menu[]>('/menus')
    return response.data
  },

  async getById(id: string): Promise<Menu> {
    const response = await apiClient.get<Menu>(`/menus/${id}`)
    return response.data
  },

  async getHierarchy(): Promise<Menu[]> {
    const response = await apiClient.get<Menu[]>('/menus/hierarchy')
    return response.data
  },

  async getByRole(roleId: string): Promise<Menu[]> {
    const response = await apiClient.get<Menu[]>(`/menus/role/${roleId}`)
    return response.data
  },

  async create(data: CreateMenuRequest): Promise<Menu> {
    const response = await apiClient.post<Menu>('/menus', data)
    return response.data
  },

  async update(id: string, data: UpdateMenuRequest): Promise<Menu> {
    const response = await apiClient.put<Menu>(`/menus/${id}`, data)
    return response.data
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(`/menus/${id}`)
  },
}
