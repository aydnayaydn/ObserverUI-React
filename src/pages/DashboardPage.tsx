import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PermissionGuard } from '@/components/PermissionGuard'
import { Users, ShieldCheck, LayoutList, Activity, TrendingUp, UserPlus, ShieldPlus, ListPlus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate()

  const stats = [
    { title: 'Toplam Kullanıcı', value: '1,248', icon: Users, change: '+12%', gradient: 'from-indigo-500 to-purple-600' },
    { title: 'Aktif Roller', value: '24', icon: ShieldCheck, change: '+3%', gradient: 'from-emerald-500 to-green-600' },
    { title: 'Menü Öğeleri', value: '156', icon: LayoutList, change: '+8%', gradient: 'from-cyan-500 to-teal-600' },
    { title: 'Sistem Durumu', value: 'Aktif', icon: Activity, change: '100%', gradient: 'from-amber-500 to-orange-600' },
  ]

  return (
    <PermissionGuard permission="view_dashboard">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Sistem genel durumu ve istatistikler</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className={`relative overflow-hidden border-0 bg-gradient-to-br ${stat.gradient} text-white shadow-lg`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium text-white/80">{stat.title}</p>
                    <h2 className="mt-1 text-3xl font-bold">{stat.value}</h2>
                  </div>
                  <div className="rounded-xl bg-white/20 p-3">
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-md bg-white/20 px-2 py-0.5 text-xs font-medium">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    {stat.change}
                  </span>
                  <span className="text-xs text-white/70">Son 30 gün</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Son Aktiviteler</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {[1, 2, 3, 4, 5].map((item, idx) => (
                <div key={item}>
                  <div className="flex items-center gap-4 px-6 py-4">
                    <div className="shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <Activity className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold">Yeni kullanıcı eklendi</p>
                      <p className="text-xs text-muted-foreground">Admin tarafından gerçekleştirildi</p>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">5 dk önce</span>
                  </div>
                  {idx < 4 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Hızlı İşlemler</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => navigate('/users')}
              >
                <UserPlus className="h-5 w-5 text-primary" />
                Yeni Kullanıcı Ekle
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => navigate('/roles')}
              >
                <ShieldPlus className="h-5 w-5 text-emerald-500" />
                Yeni Rol Oluştur
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start gap-3"
                onClick={() => navigate('/menus')}
              >
                <ListPlus className="h-5 w-5 text-cyan-500" />
                Menü Düzenle
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </PermissionGuard>
  )
}
