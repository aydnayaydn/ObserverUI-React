import { useState, useEffect } from 'react'
import { Row, Col, Card, Table, Button, Modal, Form, Alert, Badge } from 'react-bootstrap'
import { PencilSquare, Trash, Plus, ShieldCheck } from 'react-bootstrap-icons'
import { PermissionGuard } from '@/components/PermissionGuard'
import { usePermission } from '@/hooks/usePermission'
import { roleService } from '@/services/roleService'
import { permissionService } from '@/services/permissionService'
import type { Role, Permission, CreateRoleRequest, RoleWithPermissions } from '@/types'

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
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Yükleniyor...</span>
        </div>
      </div>
    )
  }

  return (
    <PermissionGuard permission="view_roles">
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <Row className="mb-4 align-items-center">
          <Col>
            <h1 className="display-6 fw-bold">Roller</h1>
            <p className="text-muted">Sistem rollerini ve yetkilerini yönetin</p>
          </Col>
        <Col xs="auto">
          {hasPermission('create_role') && (
          <Button variant="primary" onClick={handleCreate}>
            <Plus size={20} className="me-2" />
            Yeni Rol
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
                  <th className="fw-semibold">Rol Adı</th>
                  <th className="fw-semibold">Açıklama</th>
                  <th className="fw-semibold text-end">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr key={role.id}>
                    <td className="align-middle">
                      <Badge bg="primary" className="me-2">
                        {role.name}
                      </Badge>
                    </td>
                    <td className="align-middle">{role.description}</td>
                    <td className="align-middle text-end">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(role)}
                      >
                        <PencilSquare size={16} />
                      </Button>
                      <Button
                        variant="outline-info"
                        size="sm"
                        className="me-2"
                        onClick={() => handleManagePermissions(role)}
                      >
                        <ShieldCheck size={16} />
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(role.id)}
                      >
                        <Trash size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      {/* Create/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingRole ? 'Rol Düzenle' : 'Yeni Rol'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit} autoComplete="off">
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Rol Adı</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                autoComplete="off"
                name="rolename"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Açıklama</Form.Label>
              <Form.Control
                type="text"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                autoComplete="off"
                name="description"
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              İptal
            </Button>
            <Button variant="primary" type="submit">
              {editingRole ? 'Güncelle' : 'Oluştur'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* Permissions Modal */}
      <Modal
        show={showPermissionsModal}
        onHide={() => setShowPermissionsModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>{selectedRole?.name} - İzin Yönetimi</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {Object.entries(groupPermissionsByCategory()).map(([category, perms]) => (
            <div key={category} className="mb-4">
              <h5 className="text-primary mb-3">{category}</h5>
              {perms.map((perm) => (
                <Form.Check
                  key={perm.id}
                  type="checkbox"
                  id={`perm-${perm.id}`}
                  className="mb-3"
                  checked={selectedPermissions.includes(perm.id)}
                  onChange={() => togglePermission(perm.id)}
                  label={
                    <div>
                      <strong>{perm.name}</strong> <Badge bg="secondary">{perm.code}</Badge>
                      <div className="text-muted small">{perm.description}</div>
                    </div>
                  }
                />
              ))}
            </div>
          ))}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowPermissionsModal(false)}>
            İptal
          </Button>
          <Button variant="primary" onClick={handleSavePermissions}>
            Kaydet
          </Button>
        </Modal.Footer>
      </Modal>
      </Card.Body>
    </Card>
    </PermissionGuard>
  )
}
