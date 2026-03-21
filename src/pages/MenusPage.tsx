import { useState, useEffect } from 'react'
import { PermissionGuard } from '@/components/PermissionGuard'
import { usePermission } from '@/hooks/usePermission'
import { menuService } from '@/services/menuService'
import type { Menu, CreateMenuRequest } from '@/types'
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
import {
  Plus, Pencil, Trash2, AlertCircle, CheckCircle2,
  LayoutDashboard, Users, Shield, Menu as MenuIcon2, Settings,
  Home, FileText, BarChart2, Bell, Lock, Star, Folder,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard,
  people: Users,
  users: Users,
  shield: Shield,
  menu: MenuIcon2,
  settings: Settings,
  home: Home,
  file: FileText,
  chart: BarChart2,
  bell: Bell,
  lock: Lock,
  star: Star,
  folder: Folder,
}

function MenuIcon({ name }: { name?: string }) {
  if (!name) return null
  const Icon = iconMap[name.toLowerCase()]
  if (!Icon) return <span className="mr-2 text-xs text-muted-foreground">{name}</span>
  return <Icon className="mr-2 h-4 w-4 text-muted-foreground shrink-0" />
}

export const MenusPage: React.FC = () => {
  const { hasPermission } = usePermission()
  const [menus, setMenus] = useState<Menu[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingMenu, setEditingMenu] = useState<Menu | null>(null)

  const [formData, setFormData] = useState<CreateMenuRequest>({
    name: '',
    path: '',
    icon: '',
    parentId: undefined,
    order: 0,
    isActive: true,
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const data = await menuService.getHierarchy()
      setMenus(data)
    } catch {
      setError('Veri yüklenirken hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setEditingMenu(null)
    setFormData({
      name: '',
      path: '',
      icon: '',
      parentId: undefined,
      order: 0,
      isActive: true,
    })
    setShowModal(true)
  }

  const handleEdit = (menu: Menu) => {
    setEditingMenu(menu)
    setFormData({
      name: menu.name,
      path: menu.path,
      icon: menu.icon || '',
      parentId: menu.parentId,
      order: menu.order,
      isActive: menu.isActive,
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Bu menüyü silmek istediğinize emin misiniz?')) return

    try {
      await menuService.delete(id)
      setSuccess('Menü başarıyla silindi')
      loadData()
    } catch {
      setError('Menü silinirken hata oluştu')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      if (editingMenu) {
        await menuService.update(editingMenu.id, formData)
        setSuccess('Menü başarıyla güncellendi')
      } else {
        await menuService.create(formData)
        setSuccess('Menü başarıyla oluşturuldu')
      }
      setShowModal(false)
      loadData()
    } catch {
      setError('İşlem başarısız oldu')
    }
  }

  const renderMenuTree = (menuItems: Menu[], level = 0): JSX.Element[] => {
    const elements: JSX.Element[] = []
    
    menuItems.forEach((menu) => {
      elements.push(
        <TableRow key={menu.id} className={level > 0 ? 'bg-muted/30' : ''}>
          <TableCell style={{ paddingLeft: `${level * 2 + 1}rem` }}>
            <div className="flex items-center">
              <MenuIcon name={menu.icon} />
              <span className="font-medium">{menu.name}</span>
            </div>
          </TableCell>
          <TableCell>
            <code className="text-xs rounded bg-muted px-1.5 py-0.5">{menu.path}</code>
          </TableCell>
          <TableCell className="text-center">{menu.order}</TableCell>
          <TableCell className="text-center">
            <Badge variant={menu.isActive ? 'default' : 'secondary'}>
              {menu.isActive ? 'Aktif' : 'Pasif'}
            </Badge>
          </TableCell>
          <TableCell className="text-right">
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="icon" onClick={() => handleEdit(menu)}>
                <Pencil className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(menu.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </TableCell>
        </TableRow>
      )
      
      if (menu.children && menu.children.length > 0) {
        elements.push(...renderMenuTree(menu.children, level + 1))
      }
    })
    
    return elements
  }

  const flattenMenus = (menuItems: Menu[]): Menu[] => {
    let result: Menu[] = []
    menuItems.forEach((menu) => {
      result.push(menu)
      if (menu.children && menu.children.length > 0) {
        result = result.concat(flattenMenus(menu.children))
      }
    })
    return result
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
    <PermissionGuard permission="view_menus">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Menüler</h1>
            <p className="text-muted-foreground">Sistem menülerini hiyerarşik olarak yönetin</p>
          </div>
          {hasPermission('create_menu') && (
            <Button onClick={handleCreate}>
              <Plus className="mr-2 h-4 w-4" />
              Yeni Menü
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
                  <TableHead>Menü Adı</TableHead>
                  <TableHead>Yol</TableHead>
                  <TableHead className="text-center">Sıra</TableHead>
                  <TableHead className="text-center">Durum</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>{renderMenuTree(menus)}</TableBody>
            </Table>
          </CardContent>
        </Card>

        <Dialog open={showModal} onOpenChange={setShowModal}>
          <DialogContent className="sm:max-w-xl">
            <DialogHeader>
              <DialogTitle>{editingMenu ? 'Menü Düzenle' : 'Yeni Menü'}</DialogTitle>
              <DialogDescription>
                {editingMenu ? 'Menü bilgilerini güncelleyin' : 'Yeni bir menü oluşturun'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} autoComplete="off">
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="menuName">Menü Adı</Label>
                    <Input
                      id="menuName"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      autoComplete="off"
                      name="menuname"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="menuPath">Yol</Label>
                    <Input
                      id="menuPath"
                      value={formData.path}
                      onChange={(e) => setFormData({ ...formData, path: e.target.value })}
                      required
                      autoComplete="off"
                      name="menupath"
                      placeholder="/dashboard"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="menuIcon">İkon (Emoji)</Label>
                    <Input
                      id="menuIcon"
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      autoComplete="off"
                      name="menuicon"
                      placeholder="🏠"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="menuOrder">Sıra</Label>
                    <Input
                      id="menuOrder"
                      type="number"
                      value={formData.order}
                      onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                      required
                      autoComplete="off"
                      name="menuorder"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parentMenu">Üst Menü</Label>
                  <select
                    id="parentMenu"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    value={formData.parentId || ''}
                    onChange={(e) =>
                      setFormData({ ...formData, parentId: e.target.value || undefined })
                    }
                  >
                    <option value="">Ana Menü</option>
                    {flattenMenus(menus).map((menu) => (
                      <option key={menu.id} value={menu.id}>
                        {menu.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, isActive: checked === true })
                    }
                  />
                  <label htmlFor="isActive" className="text-sm font-medium cursor-pointer">
                    Aktif
                  </label>
                </div>
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setShowModal(false)}>
                  İptal
                </Button>
                <Button type="submit">
                  {editingMenu ? 'Güncelle' : 'Oluştur'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </PermissionGuard>
  )
}
