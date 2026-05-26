"use client";
import { useState } from "react";
import Link from "next/link";
import { Briefcase, MessageCircle, Star, DollarSign, Bell, User, Shield, ChevronRight, Plus, Clock, CheckCircle, MapPin, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const user = {
  name: "Samuel Valencia",
  role: "Maestro de Obra",
  img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  rating: 4.8,
  reviews: 23,
  completedJobs: 47,
  verified: true,
  premium: false,
  balance: 1250000,
  city: "Bogotá",
  specialties: ["Estructuras", "Acabados", "Plomería"],
};

const activeJobs = [
  { id: 1, title: "Remodelación cocina", client: "María García", status: "in_progress", amount: 1000000, milestone: "Etapa 3 de 4", dueDate: "28 May", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=60&h=60&fit=crop" },
  { id: 2, title: "Pintura apartamento", client: "Juan Rodríguez", status: "pending_approval", amount: 450000, milestone: "Pendiente aprobación", dueDate: "30 May", img: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=60&h=60&fit=crop" },
];

const recentOffers = [
  { id: 1, job: "Instalación eléctrica", budget: 800000, location: "Chapinero, Bogotá", posted: "Hace 2h" },
  { id: 2, job: "Construcción muro", budget: 1500000, location: "Suba, Bogotá", posted: "Hace 5h" },
  { id: 3, job: "Reparación cubierta", budget: 600000, location: "Usaquén, Bogotá", posted: "Hace 1d" },
];

const notifications = [
  { id: 1, text: "María García aprobó la etapa 2", time: "Hace 30 min", type: "success" },
  { id: 2, text: "Nueva oferta de trabajo en tu área", time: "Hace 1h", type: "info" },
  { id: 3, text: "Tu pago de $350.000 fue liberado", time: "Hace 2h", type: "payment" },
  { id: 4, text: "Juan Rodríguez envió un mensaje", time: "Hace 3h", type: "message" },
];

export default function DashboardPage() {
  const [tab, setTab] = useState("overview");
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-sm">C</div>
            <span className="font-bold">Cubo</span>
          </Link>
          <nav className="hidden md:flex gap-4 text-sm text-slate-400">
            <Link href="/workers" className="hover:text-white">Buscar trabajo</Link>
            <Link href="/jobs" className="hover:text-white">Ver trabajos</Link>
            <Link href="/chat" className="hover:text-white">Mensajes</Link>
          </nav>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white h-8 w-8 p-0 relative" onClick={()=>setNotifOpen(!notifOpen)}>
                <Bell className="w-4 h-4" />
                <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-orange-500 rounded-full" />
              </Button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-xl shadow-xl z-50">
                  <div className="p-3 border-b border-slate-800 flex items-center justify-between">
                    <span className="font-semibold text-sm">Notificaciones</span>
                    <Badge className="bg-orange-500 text-white text-xs">{notifications.length}</Badge>
                  </div>
                  {notifications.map(n=>(
                    <div key={n.id} className="p-3 border-b border-slate-800 hover:bg-slate-800 transition-colors">
                      <p className="text-sm">{n.text}</p>
                      <p className="text-slate-500 text-xs mt-1">{n.time}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <img src={user.img} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={user.img} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
              {user.verified && <CheckCircle className="absolute -bottom-1 -right-1 w-5 h-5 text-orange-500 bg-slate-950 rounded-full" />}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{user.name}</h1>
                {user.premium && <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20 text-xs">Premium</Badge>}
              </div>
              <p className="text-slate-400 text-sm">{user.role} · {user.city}</p>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /><span className="text-sm font-medium">{user.rating}</span><span className="text-slate-500 text-xs">({user.reviews} reseñas)</span></div>
                <span className="text-slate-600">·</span>
                <span className="text-sm text-slate-400">{user.completedJobs} trabajos</span>
              </div>
            </div>
          </div>
          <div className="md:ml-auto flex gap-3">
            <Link href="/profile"><Button variant="outline" className="border-slate-700 text-slate-300 text-sm">Editar Perfil</Button></Link>
            {!user.premium && <Link href="/register"><Button className="bg-orange-500 hover:bg-orange-600 text-sm">Ir a Premium</Button></Link>}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1"><DollarSign className="w-4 h-4 text-green-400" /><span className="text-slate-400 text-xs">Balance disponible</span></div>
              <p className="text-xl font-bold text-green-400">${user.balance.toLocaleString("es-CO")}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1"><Briefcase className="w-4 h-4 text-orange-400" /><span className="text-slate-400 text-xs">Trabajos activos</span></div>
              <p className="text-xl font-bold text-orange-400">{activeJobs.length}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1"><Star className="w-4 h-4 text-yellow-400" /><span className="text-slate-400 text-xs">Calificación</span></div>
              <p className="text-xl font-bold text-yellow-400">{user.rating}/5</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-1"><TrendingUp className="w-4 h-4 text-blue-400" /><span className="text-slate-400 text-xs">Completados</span></div>
              <p className="text-xl font-bold text-blue-400">{user.completedJobs}</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex gap-4 mb-6 border-b border-slate-800">
          {[["overview","Resumen"],["jobs","Mis Trabajos"],["offers","Ofertas"],["reviews","Reseñas"],["settings","Ajustes"]].map(([k,l])=>(
            <button key={k} onClick={()=>setTab(k)} className={`pb-3 px-1 text-sm font-medium transition-colors border-b-2 -mb-px ${tab===k?"border-orange-500 text-orange-400":"border-transparent text-slate-400 hover:text-white"}`}>{l}</button>
          ))}
        </div>

        {tab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold">Trabajos Activos</h2>
                <Link href="/jobs"><Button size="sm" variant="ghost" className="text-orange-400 hover:text-orange-300 text-xs">Ver todos</Button></Link>
              </div>
              <div className="space-y-3">
                {activeJobs.map(j=>(
                  <Card key={j.id} className="bg-slate-900 border-slate-800 hover:border-orange-500/50 transition-colors">
                    <CardContent className="p-4 flex items-center gap-4">
                      <img src={j.img} alt={j.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-medium text-sm truncate">{j.title}</h3>
                          <span className="text-orange-400 font-semibold text-sm shrink-0 ml-2">${j.amount.toLocaleString("es-CO")}</span>
                        </div>
                        <p className="text-slate-400 text-xs mb-1">{j.client} · vence {j.dueDate}</p>
                        <Badge className={`text-xs ${j.status==="in_progress"?"bg-yellow-500/10 text-yellow-400 border-yellow-500/20":"bg-blue-500/10 text-blue-400 border-blue-500/20"}`}>{j.milestone}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Link href="/jobs/new"><Button variant="outline" className="w-full border-slate-700 text-slate-400 border-dashed hover:border-orange-500 hover:text-orange-400 text-sm"><Plus className="w-4 h-4 mr-1" />Publicar nuevo trabajo</Button></Link>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold">Accesos Rápidos</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { href: "/chat", icon: MessageCircle, label: "Mensajes", color: "text-blue-400", badge: "3" },
                  { href: "/escrow", icon: Shield, label: "Pagos Escrow", color: "text-green-400", badge: "" },
                  { href: "/reviews", icon: Star, label: "Reseñas", color: "text-yellow-400", badge: "" },
                  { href: "/training", icon: TrendingUp, label: "Capacitación", color: "text-purple-400", badge: "" },
                  { href: "/workers", icon: User, label: "Mi Perfil", color: "text-orange-400", badge: "" },
                  { href: "/jobs", icon: Briefcase, label: "Ver Trabajos", color: "text-slate-300", badge: "" },
                ].map(item=>(
                  <Link key={item.href} href={item.href}>
                    <Card className="bg-slate-900 border-slate-800 hover:border-orange-500/50 transition-colors cursor-pointer">
                      <CardContent className="p-4 flex items-center gap-3">
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                        <span className="text-sm font-medium">{item.label}</span>
                        {item.badge && <Badge className="ml-auto bg-orange-500 text-white text-xs">{item.badge}</Badge>}
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>

              <Card className="mt-4 bg-gradient-to-br from-orange-500/10 to-orange-600/5 border-orange-500/20">
                <CardContent className="p-4">
                  <p className="font-semibold text-sm mb-1">¿Quieres más visibilidad?</p>
                  <p className="text-slate-400 text-xs mb-3">Con Premium apareces primero en búsquedas y puedes enviar ofertas ilimitadas.</p>
                  <Link href="/register"><Button className="w-full bg-orange-500 hover:bg-orange-600 text-sm">Ver Plan Premium · $15.000/mes</Button></Link>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {tab === "jobs" && (
          <div className="space-y-4">
            {activeJobs.map(j=>(
              <Card key={j.id} className="bg-slate-900 border-slate-800">
                <CardContent className="p-5 flex items-center gap-4">
                  <img src={j.img} alt={j.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold">{j.title}</h3>
                    <p className="text-slate-400 text-sm">{j.client}</p>
                    <div className="flex gap-2 mt-1">
                      <Badge className={`text-xs ${j.status==="in_progress"?"bg-yellow-500/10 text-yellow-400 border-yellow-500/20":"bg-blue-500/10 text-blue-400 border-blue-500/20"}`}>{j.milestone}</Badge>
                      <span className="text-xs text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" />Vence {j.dueDate}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-orange-400">${j.amount.toLocaleString("es-CO")}</p>
                    <div className="flex gap-2 mt-2">
                      <Link href="/chat"><Button size="sm" variant="outline" className="border-slate-700 text-slate-300 text-xs">Chat</Button></Link>
                      <Link href="/escrow"><Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-xs">Escrow</Button></Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {tab === "offers" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-bold">Trabajos cerca de ti</h2>
              <Link href="/jobs"><Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-xs">Ver mapa</Button></Link>
            </div>
            {recentOffers.map(o=>(
              <Card key={o.id} className="bg-slate-900 border-slate-800 hover:border-orange-500/50 transition-colors">
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{o.job}</h3>
                    <div className="flex gap-3 text-xs text-slate-500 mt-1">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{o.location}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{o.posted}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-400">${o.budget.toLocaleString("es-CO")}</p>
                    <Link href="/chat"><Button size="sm" className="mt-1 bg-orange-500 hover:bg-orange-600 text-xs">Ofertar</Button></Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {(tab === "reviews" || tab === "settings") && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              {tab === "reviews" ? <Star className="w-8 h-8 text-yellow-400" /> : <User className="w-8 h-8 text-slate-400" />}
            </div>
            <h2 className="text-lg font-bold mb-2">{tab === "reviews" ? "Reseñas" : "Ajustes"}</h2>
            <p className="text-slate-400 mb-4">
              {tab === "reviews" ? "Tienes 23 reseñas con calificación 4.8/5" : "Gestiona tu cuenta y preferencias"}
            </p>
            <Link href={tab === "reviews" ? "/reviews" : "/profile"}>
              <Button className="bg-orange-500 hover:bg-orange-600">
                {tab === "reviews" ? "Ver todas las reseñas" : "Editar perfil completo"}
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
