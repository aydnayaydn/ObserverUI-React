import { useState, useEffect } from 'react'
import { Row, Col, Card, Table, Button, Modal, Form, Badge, Alert } from 'react-bootstrap'
import { PencilSquare, Trash, Plus } from 'react-bootstrap-icons'
import { PermissionGuard } from '@/components/PermissionGuard'
import { usePermission } from '@/hooks/usePermission'
import { userService } from '@/services/userService'
import { roleService } from '@/services/roleService'
import type { User, Role, CreateUserRequest } from '@/types'

export const UsersPage: React.FC = () => {
  const { hasPermission } = usePermission()
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const [formData, setFormData] = useState<CreateUserRequest>({
    userName: '',
    email: '',
    password: '',
    roleIds: [],
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [usersData, rolesData] = await Promise.all([
        userService.getAll(),
        roleService.getAll(),
      ])
      setUsers(usersData)
      setRoles(rolesData)
    } catch {
      setError('Veri yüklenirken hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setEditingUser(null)
    setFormData({ userName: '', email: '', password: '', roleIds: [] })
    setShowModal(true)
  }

  const handleEdit = (user: User) => {
    setEditingUser(user)
    setFormData({
      userName: user.userName,
      email: user.email,
      password: '',
      roleIds: user.roleIds,
    })
    setShowModal(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) return

    try {
      await userService.delete(id)
      setSuccess('Kullanıcı başarıyla silindi')
      loadData()
    } catch {
      setError('Kullanıcı silinirken hata oluştu')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      if (editingUser) {
        await userService.update(editingUser.id, formData)
        setSuccess('Kullanıcı başarıyla güncellendi')
      } else {
        await userService.create(formData)
        setSuccess('Kullanıcı başarıyla oluşturuldu')
      }
      setShowModal(false)
      loadData()
    } catch {
      setError('İşlem başarısız oldu')
    }
  }

  const toggleRole = (roleId: string) => {
    setFormData((prev) => ({
      ...prev,
      roleIds: prev.roleIds.includes(roleId)
        ? prev.roleIds.filter((id) => id !== roleId)
        : [...prev.roleIds, roleId],
    }))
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
    <PermissionGuard permission="view_users">
      <Card className="border-0 shadow-sm">
        <Card.Body>
          <Row className="mb-4 align-items-center">
            <Col>
              <h1 className="display-6 fw-bold">Kullanıcılar</h1>
              <p className="text-muted">Sistem kullanıcılarını yönetin</p>
            </Col>
          <Col xs="auto">
            {hasPermission('create_user') && (
              <Button variant="primary" onClick={handleCreate}>
                <Plus size={20} className="me-2" />
                Yeni Kullanıcı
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
                  <th className="fw-semibold">Kullanıcı Adı</th>
                  <th className="fw-semibold">Email</th>
                  <th className="fw-semibold">Roller</th>
                  <th className="fw-semibold text-end">İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="align-middle">{user.userName}</td>
                    <td className="align-middle">{user.email}</td>
                    <td className="align-middle">
                      {user.roleNames.map((role, idx) => (
                        <Badge key={idx} bg="primary" className="me-1">
                          {role}
                        </Badge>
                      ))}
                    </td>
                    <td className="align-middle text-end">
                      {hasPermission('edit_user') && (
                        <Button
                          variant="outline-primary"
                          size="sm"
                          className="me-2"
                          onClick={() => handleEdit(user)}
                        >
                          <PencilSquare size={16} />
                        </Button>
                      )}
                      {hasPermission('delete_user') && (
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(user.id)}
                        >
                          <Trash size={16} />
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editingUser ? 'Kullanıcı Düzenle' : 'Yeni Kullanıcı'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit} autoComplete="off">
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Kullanıcı Adı</Form.Label>
              <Form.Control
                type="text"
                value={formData.userName}
                onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
                required
                autoComplete="off"
                name="username"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                autoComplete="off"
                name="email"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                {editingUser ? 'Yeni Şifre (boş bırakabilirsiniz)' : 'Şifre'}
              </Form.Label>
              <Form.Control
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required={!editingUser}
                autoComplete="new-password"
                name="new-password"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Roller</Form.Label>
              <div className="border rounded p-3">
                {roles.map((role) => (
                  <Form.Check
                    key={role.id}
                    type="checkbox"
                    id={`role-${role.id}`}
                    label={`${role.name} - ${role.description}`}
                    checked={formData.roleIds.includes(role.id)}
                    onChange={() => toggleRole(role.id)}
                    className="mb-2"
                  />
                ))}
              </div>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              İptal
            </Button>
            <Button variant="primary" type="submit">
              {editingUser ? 'Güncelle' : 'Oluştur'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
      </Card.Body>
    </Card>
    </PermissionGuard>
  )
}
