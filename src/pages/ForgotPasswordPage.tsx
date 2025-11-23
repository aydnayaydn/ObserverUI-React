import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { authService } from '@/services/authService'

export const ForgotPasswordPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const tokenFromUrl = searchParams.get('token')
  
  const [step, setStep] = useState<'email' | 'reset'>(tokenFromUrl ? 'reset' : 'email')
  const [email, setEmail] = useState('')
  const [token, setToken] = useState(tokenFromUrl || '')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (tokenFromUrl) {
      setStep('reset')
      setToken(tokenFromUrl)
    }
  }, [tokenFromUrl])

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await authService.forgotPassword({ email })
      setSuccess('Şifre sıfırlama bağlantısı email adresinize gönderildi. Lütfen emailinizi kontrol edin.')
    } catch (err) {
      setError('Email gönderilirken hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (newPassword !== confirmPassword) {
      setError('Şifreler eşleşmiyor')
      return
    }

    if (newPassword.length < 6) {
      setError('Şifre en az 6 karakter olmalıdır')
      return
    }

    setLoading(true)

    try {
      await authService.resetPassword({ token, newPassword })
      setSuccess('Şifreniz başarıyla değiştirildi. Giriş sayfasına yönlendiriliyorsunuz...')
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      setError('Şifre sıfırlama başarısız oldu. Token geçersiz veya süresi dolmuş olabilir.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-primary bg-gradient">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            <Card className="shadow-lg border-0">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <h1 className="display-6 fw-bold mb-2">
                    <span className="text-primary">Observer</span>
                    <span className="text-warning">UI</span>
                  </h1>
                  <h4 className="mb-2">Şifremi Unuttum</h4>
                  <p className="text-muted small">
                    {step === 'email'
                      ? 'Email adresinizi girin, şifre sıfırlama bağlantısı gönderelim'
                      : "Email'inize gelen kodu ve yeni şifrenizi girin"}
                  </p>
                </div>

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

                {step === 'email' ? (
                  <Form onSubmit={handleRequestReset} autoComplete="off">
                    <Form.Group className="mb-4">
                      <Form.Label>Email Adresi</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="ornek@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoComplete="off"
                        name="forgot-email"
                      />
                    </Form.Group>

                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100 mb-3"
                      disabled={loading}
                    >
                      {loading ? 'Gönderiliyor...' : 'Sıfırlama Bağlantısı Gönder'}
                    </Button>

                    <div className="text-center">
                      <Button
                        variant="link"
                        onClick={() => navigate('/login')}
                        className="text-decoration-none"
                      >
                        Giriş sayfasına dön
                      </Button>
                    </div>
                  </Form>
                ) : (
                  <Form onSubmit={handleResetPassword} autoComplete="off">
                    <Form.Group className="mb-3">
                      <Form.Label>Sıfırlama Kodu</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Email'inize gelen kodu girin"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        required
                        autoComplete="off"
                        name="reset-token"
                        readOnly={!!tokenFromUrl}
                        className={tokenFromUrl ? 'bg-light' : ''}
                      />
                      {tokenFromUrl && (
                        <Form.Text className="text-muted">
                          Token email bağlantısından otomatik alındı
                        </Form.Text>
                      )}
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Yeni Şifre</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="En az 6 karakter"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        autoComplete="new-password"
                        name="new-password"
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Yeni Şifre (Tekrar)</Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Şifrenizi tekrar girin"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        autoComplete="new-password"
                        name="confirm-password"
                      />
                    </Form.Group>

                    <Button
                      variant="primary"
                      type="submit"
                      className="w-100 mb-3"
                      disabled={loading}
                    >
                      {loading ? 'Değiştiriliyor...' : 'Şifremi Değiştir'}
                    </Button>

                    <div className="text-center">
                      <Button
                        variant="link"
                        onClick={() => navigate('/login')}
                        className="text-decoration-none"
                      >
                        Giriş sayfasına dön
                      </Button>
                    </div>
                  </Form>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
