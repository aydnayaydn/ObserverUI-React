import { Card, Row, Col } from 'react-bootstrap'
import { People, ShieldCheck, List, Activity } from 'react-bootstrap-icons'
import { PermissionGuard } from '@/components/PermissionGuard'

export const DashboardPage: React.FC = () => {
  const stats = [
    { title: 'Toplam Kullanıcı', value: '1,248', icon: People, color: 'primary', change: '+12%', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { title: 'Aktif Roller', value: '24', icon: ShieldCheck, color: 'success', change: '+3%', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
    { title: 'Menü Öğeleri', value: '156', icon: List, color: 'info', change: '+8%', gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)' },
    { title: 'Sistem Durumu', value: 'Aktif', icon: Activity, color: 'warning', change: '100%', gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' },
  ]

  return (
    <PermissionGuard permission="view_dashboard">
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <div className="mb-4">
          <h1 className="display-5 fw-bold">Dashboard</h1>
          <p className="text-muted">Sistem genel durumu ve istatistikler</p>
        </div>

        <Row className="g-4">
          {stats.map((stat, index) => (
            <Col key={index} xs={12} sm={6} lg={3}>
              <Card className="h-100 border-0 overflow-hidden position-relative" style={{ background: stat.gradient }}>
                <Card.Body className="text-white">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <p className="mb-1 small opacity-75">{stat.title}</p>
                      <h2 className="mb-0 fw-bold display-6">{stat.value}</h2>
                    </div>
                    <div className="p-3 bg-white bg-opacity-25 rounded-3">
                      <stat.icon size={28} />
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="badge bg-white bg-opacity-25 text-white me-2">
                      {stat.change}
                    </span>
                    <small className="opacity-75">Son 30 gün</small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-4 g-4">
          <Col lg={8}>
            <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
              <Card.Header className="border-bottom py-3">
                <h5 className="mb-0 fw-semibold">Son Aktiviteler</h5>
              </Card.Header>
              <Card.Body className="p-0">
                <div className="list-group list-group-flush">
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div key={item} className="list-group-item border-0 px-4 py-3">
                      <div className="d-flex align-items-center">
                        <div className="flex-shrink-0">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                            <Activity size={18} className="text-primary" />
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <h6 className="mb-1 fw-semibold">Yeni kullanıcı eklendi</h6>
                          <p className="mb-0 text-muted small">Admin tarafından gerçekleştirildi</p>
                        </div>
                        <small className="text-muted">5 dk önce</small>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="shadow-sm border-0" style={{ borderRadius: '12px' }}>
              <Card.Header className="border-bottom py-3">
                <h5 className="mb-0 fw-semibold">Hızlı İşlemler</h5>
              </Card.Header>
              <Card.Body>
                <div className="d-grid gap-3">
                  <button className="btn btn-outline-primary text-start d-flex align-items-center">
                    <People className="me-3" size={20} />
                    <span>Yeni Kullanıcı Ekle</span>
                  </button>
                  <button className="btn btn-outline-success text-start d-flex align-items-center">
                    <ShieldCheck className="me-3" size={20} />
                    <span>Yeni Rol Oluştur</span>
                  </button>
                  <button className="btn btn-outline-info text-start d-flex align-items-center">
                    <List className="me-3" size={20} />
                    <span>Menü Düzenle</span>
                  </button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Card.Body>
    </Card>
    </PermissionGuard>
  )
}
