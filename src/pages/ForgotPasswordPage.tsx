import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { authService } from '@/services/authService'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'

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
    <div className="min-h-screen flex items-center justify-content-center bg-gradient-to-br from-primary/20 via-background to-primary/10 p-4">
      <div className="w-full max-w-md mx-auto">
        <Card className="shadow-2xl border-0">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-bold">
              <span className="text-primary">Observer</span>
              <span className="text-amber-500">UI</span>
            </CardTitle>
            <CardDescription className="text-base">
              {step === 'email'
                ? 'Email adresinizi girin, şifre sıfırlama bağlantısı gönderelim'
                : "Email'inize gelen kodu ve yeni şifrenizi girin"}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {success && (
              <Alert className="mb-4 border-green-500/50 text-green-700 dark:text-green-400 [&>svg]:text-green-600">
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}

            {step === 'email' ? (
              <form onSubmit={handleRequestReset} autoComplete="off" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="forgot-email">Email Adresi</Label>
                  <Input
                    id="forgot-email"
                    type="email"
                    placeholder="ornek@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="off"
                    name="forgot-email"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {loading ? 'Gönderiliyor...' : 'Sıfırlama Bağlantısı Gönder'}
                </Button>

                <div className="text-center">
                  <Button
                    variant="link"
                    type="button"
                    onClick={() => navigate('/login')}
                    className="text-sm"
                  >
                    Giriş sayfasına dön
                  </Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleResetPassword} autoComplete="off" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reset-token">Sıfırlama Kodu</Label>
                  <Input
                    id="reset-token"
                    type="text"
                    placeholder="Email'inize gelen kodu girin"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    required
                    autoComplete="off"
                    name="reset-token"
                    readOnly={!!tokenFromUrl}
                    className={tokenFromUrl ? 'bg-muted' : ''}
                  />
                  {tokenFromUrl && (
                    <p className="text-xs text-muted-foreground">
                      Token email bağlantısından otomatik alındı
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="new-password">Yeni Şifre</Label>
                  <Input
                    id="new-password"
                    type="password"
                    placeholder="En az 6 karakter"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    name="new-password"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Yeni Şifre (Tekrar)</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Şifrenizi tekrar girin"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    autoComplete="new-password"
                    name="confirm-password"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {loading ? 'Değiştiriliyor...' : 'Şifremi Değiştir'}
                </Button>

                <div className="text-center">
                  <Button
                    variant="link"
                    type="button"
                    onClick={() => navigate('/login')}
                    className="text-sm"
                  >
                    Giriş sayfasına dön
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
