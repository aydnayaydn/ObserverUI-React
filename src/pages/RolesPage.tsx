import { useState, useEffect } from 'react'
import { PermissionGuard } from '@/components/PermissionGuard'
import { usePermission } from '@/hooks/usePermission'
import { roleService } from '@/services/roleService'
import { permissionService } from '@/services/permissionService'
import type { Role, Permission, CreateRoleRequest, RoleWithPermissions } from '@/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { Plus, Pencil, Trash2, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react'

export const RolesPage: React.FC = () => {
  const { hasPermission } = usePermission()
  const [roles, setRoles] = useState<Role[]>([])
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [showPermissionsModal, setShowPermissionsModal] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [selectedRole, setSelectedRole] = useState<RoleWithPermissions | null>(null)
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([])

  const [formData, setFormData] = useState<CreateRoleRequest>({
    name: '',
    description: '',
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [rolesData, permissionsData] = await Promise.all([
        roleService.getAll(),
        permissionService.getAll(),
      ])
      setRoles(rolesData)
      setPermissions(permissionsData)
    } catch {
      setError('Veri yüklenirken hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setEditingRole(null)
    setFormData({ name: '', description: '' })
    setShowModal(true)
  }

  const handleEdit = (role: Role) => {
    setEditingRole(role)
    setFormData({ name: role.name, description: role.description })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Bu rolü silmek istediğinize emin misiniz?')) return

    try {
      await roleService.delete(id)
      setSuccess('Rol başarıyla silindi')
      loadData()
    } catch {
      setError('Rol silinirken hata oluştu')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      if (editingRole) {
        await roleService.update(editingRole.id, formData)
        setSuccess('Rol başarıyla güncellendi')
      } else {
        await roleService.create(formData)
        setSuccess('Rol başarıyla oluşturuldu')
      }
      setShowModal(false)
      loadData()
    } catch {
      setError('İşlem başarısız oldu')
    }
  }

  const handleManagePermissions = async (role: Role) => {
    try {
      const roleWithPerms = await roleService.getWithPermissions(role.id)
      setSelectedRole(roleWithPerms)
      setSelectedPermissions(roleWithPerms.permissions.map((p) => p.id))
      setShowPermissionsModal(true)
    } catch {
      setError('İzinler yüklenirken hata oluştu')
    }
  }

  const handleSavePermissions = async () => {
    if (!selectedRole) return

    try {
      await roleService.assignPermissions(selectedRole.id, {
        roleId: selectedRole.id,
        permissionIds: selectedPermissions,
      })
      setSuccess('İzinler başarıyla atandı')
      setShowPermissionsModal(false)
      loadData()
    } catch {
      setError('İzinler atanırken hata oluştu')
    }
  }

  const togglePermission = (permissionId: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permissionId)
        ? prev.filter((id) => id !== permissionId)
        : [...prev, permissionId]
    )
  }

  const groupPermissionsByCategory = () => {
    const grouped: Record<string, Permission[]> = {}
    permissions.forEach((perm) => {
      if (!grouped[perm.category]) {
        grouped[perm.category] = []
      }
      grouped[perm.category].push(perm)
    })
    return grouped
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  return (
    <PermissionGuard permission="view_roles">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Roller</h1>
            <p className="text-muted-foreground">Sistem rollerini ve yetkilerini yönetin</p>
          </div>
          {hasPermission('create_role') && (
            <Button onClick={handleCreate}>
              <Plus className="mr-2 h-4 w-4" />
              Yeni Rol
            </Button>
          )}
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert className="border-green-500/50 text-green-700 dark:text-green-400 [&>svg]:text-green-600">
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rol Adı</TableHead>
                  <TableHead>Açıklama</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell>
                      <Badge>{role.name}</Badge>
                    </TableCell>
                    <TableCell>{role.description}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleEdit(role)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" onClick={() => handleManagePermissions(role)}>
                          <ShieldCheck className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(role.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Create/Edit Modal */}
        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingRole ? 'Rol Düzenle' : 'Yeni Rol'}</DialogTitle>
              <DialogDescription>
                {editingRole ? 'Rol bilgilerini güncelleyin' : 'Yeni bir rol oluşturun'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} autoComplete="off">
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="roleName">Rol Adı</Label>
                  <Input
                    id="roleName"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    autoComplete="off"
                    name="rolename"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="roleDesc">Açıklama</Label>
                  <Input
                    id="roleDesc"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    autoComplete="off"
                    name="description"
                  />
                </div>
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                  İptal
                </Button>
                <Button type="submit">
                  {editingRole ? 'Güncelle' : 'Oluştur'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Permissions Modal */}
        <Dialog open={showPermissionsModal} onOpenChange={setShowPermissionsModal}>
          <DialogContent className="sm:max-w-2xl max-h-[85vh]">
            <DialogHeader>
              <DialogTitle>{selectedRole?.name} - İzin Yönetimi</DialogTitle>
              <DialogDescription>
                Bu role atanacak izinleri seçin
              </DialogDescription>
            </DialogHeader>
            <div className="overflow-y-auto max-h-[50vh] pr-2 space-y-6 py-4">
              {Object.entries(groupPermissionsByCategory()).map(([category, perms], idx) => (
                <div key={category}>
                  {idx > 0 && <Separator className="mb-4" />}
                  <h4 className="text-sm font-semibold text-primary mb-3">{category}</h4>
                  <div className="space-y-3">
                    {perms.map((perm) => (
                      <div key={perm.id} className="flex items-start space-x-3">
                        <Checkbox
                          id={`perm-${perm.id}`}
                          checked={selectedPermissions.includes(perm.id)}
                          onCheckedChange={() => togglePermission(perm.id)}
                          className="mt-0.5"
                        />
                        <label htmlFor={`perm-${perm.id}`} className="cursor-pointer space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{perm.name}</span>
                            <Badge variant="outline" className="text-xs">{perm.code}</Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{perm.description}</p>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowPermissionsModal(false)}>
                İptal
              </Button>
              <Button onClick={handleSavePermissions}>
                Kaydet
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </PermissionGuard>
  )
}
