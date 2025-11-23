import { useState, useEffect } from 'react'
import { Row, Col, Card, Table, Button, Modal, Form, Badge, Alert } from 'react-bootstrap'
import { PencilSquare, Trash, Plus } from 'react-bootstrap-icons'
import { PermissionGuard } from '@/components/PermissionGuard'
import { usePermission } from '@/hooks/usePermission'
import { menuService } from '@/services/menuService'
import type { Menu, CreateMenuRequest } from '@/types'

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
        <tr key={menu.id} className={level > 0 ? 'table-secondary' : ''}>
          <td className="align-middle" style={{ paddingLeft: `${level * 2 + 1}rem` }}>
            {menu.icon && <span className="me-2">{menu.icon}</span>}
            {menu.name}
          </td>
          <td className="align-middle">
            <code className="small">{menu.path}</code>
          </td>
          <td className="align-middle text-center">{menu.order}</td>
          <td className="align-middle text-center">
            <Badge bg={menu.isActive ? 'success' : 'secondary'}>
              {menu.isActive ? 'Aktif' : 'Pasif'}
            </Badge>
          </td>
          <td className="align-middle text-end">
            <Button
              variant="outline-primary"
              size="sm"
              className="me-2"
              onClick={() => handleEdit(menu)}
            >
              <PencilSquare size={16} />
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => handleDelete(menu.id)}
            >
              <Trash size={16} />
            </Button>
          </td>
        </tr>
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
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Yükleniyor...</span>
        </div>
      </div>
    )
  }

  return (
    <PermissionGuard permission="view_menus">
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <Row className="mb-4 align-items-center">
          <Col>
            <h1 className="display-6 fw-bold">Menüler</h1>
            <p className="text-muted">Sistem menülerini hiyerarşik olarak yönetin</p>
          </Col>
        <Col xs="auto">
          {hasPermission('create_menu') && (
          <Button variant="primary" onClick={handleCreate}>
            <Plus size={20} className="me-2" />
            Yeni Menü
          </Button>
          )}
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError('')}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert variant="success" dismissible onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover className="mb-0 align-middle">
              <thead>
                <tr>
                  <th className="fw-semibold">Menü Adı</th>
                  <th className="fw-semibold">Yol</th>
                  <th className="fw-semibold text-center">Sıra</th>
                  <th className="fw-semibold text-center">Durum</th>
                  <th className="fw-semibold text-end">İşlemler</th>
                </tr>
              </thead>
              <tbody>{renderMenuTree(menus)}</tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingMenu ? 'Menü Düzenle' : 'Yeni Menü'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit} autoComplete="off">
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Menü Adı</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    autoComplete="off"
                    name="menuname"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Yol</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.path}
                    onChange={(e) => setFormData({ ...formData, path: e.target.value })}
                    required
                    autoComplete="off"
                    name="menupath"
                    placeholder="/dashboard"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>İkon (Emoji)</Form.Label>
                  <Form.Control
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    autoComplete="off"
                    name="menuicon"
                    placeholder="🏠"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Sıra</Form.Label>
                  <Form.Control
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                    required
                    autoComplete="off"
                    name="menuorder"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Üst Menü</Form.Label>
              <Form.Select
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
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                id="isActive"
                label="Aktif"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              İptal
            </Button>
            <Button variant="primary" type="submit">
              {editingMenu ? 'Güncelle' : 'Oluştur'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
      </Card.Body>
    </Card>
    </PermissionGuard>
  )
}
