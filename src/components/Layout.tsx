import { Container, Navbar, Nav, NavDropdown, Button, Offcanvas } from 'react-bootstrap'
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useTheme } from '@/contexts/ThemeContext'
import { usePermission } from '@/hooks/usePermission'
import { Moon, Sun, BoxArrowRight, House, People, ShieldCheck, List } from 'react-bootstrap-icons'
import { useState } from 'react'

export const Layout: React.FC = () => {
  const { user, logout } = useAuthStore()
  const { theme, toggleTheme } = useTheme()
  const { hasPermission } = usePermission()
  const navigate = useNavigate()
  const location = useLocation()
  const [showSidebar, setShowSidebar] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: House, permission: 'view_dashboard' },
    { path: '/users', label: 'Kullanıcılar', icon: People, permission: 'view_users' },
    { path: '/roles', label: 'Roller', icon: ShieldCheck, permission: 'view_roles' },
    { path: '/menus', label: 'Menüler', icon: List, permission: 'view_menus' },
  ]

  // Filter menu items based on permissions
  const visibleMenuItems = menuItems.filter(item => hasPermission(item.permission))

  const SidebarContent = () => (
    <Nav className="flex-column gap-1">
      {visibleMenuItems.map((item) => {
        const isActive = location.pathname === item.path
        return (
          <Nav.Link
            key={item.path}
            as={Link}
            to={item.path}
            onClick={() => setShowSidebar(false)}
            className={`d-flex align-items-center py-3 px-3 rounded-3 position-relative overflow-hidden ${
              isActive ? 'active-menu-item' : 'menu-item'
            }`}
            style={{
              transition: 'all 0.3s ease',
              border: 'none',
              backgroundColor: isActive ? 'var(--bs-primary)' : 'transparent',
              color: isActive ? 'white' : 'inherit',
            }}
          >
            <item.icon className="me-3" size={20} style={{ zIndex: 1 }} />
            <span style={{ zIndex: 1, fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
          </Nav.Link>
        )
      })}
    </Nav>
  )

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar bg={theme === 'dark' ? 'dark' : 'primary'} variant="dark" className="shadow-sm">
        <Container fluid>
          <Button
            variant="outline-light"
            className="d-lg-none me-2"
            onClick={() => setShowSidebar(true)}
          >
            <List size={24} />
          </Button>
          <Navbar.Brand as={Link} to="/dashboard" className="fw-bold">
            <span className="text-warning">Observer</span>
            <span className="text-white">UI</span>
          </Navbar.Brand>
          <div className="ms-auto d-flex align-items-center gap-2">
            <Button
              variant="outline-light"
              size="sm"
              onClick={toggleTheme}
              className="rounded-circle p-2"
              style={{ width: '38px', height: '38px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </Button>
            <NavDropdown
              title={
                <div className="d-inline-flex align-items-center">
                  <div className="bg-white text-primary rounded-circle me-2 d-flex align-items-center justify-content-center fw-bold"
                       style={{ width: '32px', height: '32px', fontSize: '14px' }}>
                    {user?.userName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span className="fw-semibold">{user?.userName || 'Kullanıcı'}</span>
                </div>
              }
              id="user-dropdown"
              align="end"
              className="user-dropdown"
            >
              <NavDropdown.Header className="pb-2">
                <div className="d-flex align-items-center">
                  <div className="bg-primary text-white rounded-circle me-2 d-flex align-items-center justify-content-center fw-bold"
                       style={{ width: '40px', height: '40px', fontSize: '16px' }}>
                    {user?.userName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <div className="fw-semibold">{user?.userName || 'Kullanıcı'}</div>
                    <small className="text-muted">{user?.email}</small>
                  </div>
                </div>
              </NavDropdown.Header>
              <NavDropdown.Divider />
              <NavDropdown.Item onClick={handleLogout} className="text-danger">
                <BoxArrowRight className="me-2" />
                Çıkış Yap
              </NavDropdown.Item>
            </NavDropdown>
          </div>
        </Container>
      </Navbar>

      <div className="d-flex flex-grow-1">
        {/* Sidebar for desktop */}
        <div className="d-none d-lg-block border-end" style={{ width: '280px', backgroundColor: 'var(--bs-body-bg)' }}>
          <div className="p-4">
            <div className="mb-4">
              <small className="text-muted text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                Menü
              </small>
            </div>
            <SidebarContent />
          </div>
        </div>

        {/* Offcanvas sidebar for mobile */}
        <Offcanvas show={showSidebar} onHide={() => setShowSidebar(false)} placement="start">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              <span className="text-primary">Observer</span>
              <span className="text-warning">UI</span>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <SidebarContent />
          </Offcanvas.Body>
        </Offcanvas>

        {/* Main content */}
        <div className="flex-grow-1 overflow-auto">
          <Container fluid className="p-4">
            <Outlet />
          </Container>
        </div>
      </div>

      <footer className="bg-body-secondary text-center py-3 border-top">
        <Container>
          <small className="text-muted">
            © 2025 ObserverUI. Tüm hakları saklıdır.
          </small>
        </Container>
      </footer>
    </div>
  )
}
