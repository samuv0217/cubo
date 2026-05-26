"use client";
import { useState } from "react";
import Link from "next/link";
import { Users, Briefcase, DollarSign, Star, AlertTriangle, CheckCircle, XCircle, Eye, TrendingUp, MapPin, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const stats = [
  { label: "Trabajadores activos", value: "12.847", icon: Users, change: "+8.2%", color: "text-blue-400" },
  { label: "Trabajos completados", value: "4.231", icon: Briefcase, change: "+12.5%", color: "text-green-400" },
  { label: "Ingresos plataforma", value: "$48.5M", icon: DollarSign, change: "+15.3%", color: "text-orange-400" },
  { label: "Calificación promedio", value: "4.7", icon: Star, change: "+0.2", color: "text-yellow-400" },
  { label: "Disputas abiertas", value: "23", icon: AlertTriangle, change: "-5", color: "text-red-400" },
  { label: "Verificaciones pendientes", value: "156", icon: Shield, change: "+12", color: "text-purple-400" },
];

const recentUsers = [
  { id: 1, name: "Carlos Martínez", role: "Trabajador", city: "Bogotá", status: "Pendiente verificación", date: "Hoy 09:23", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" },
  { id: 2, name: "María García", role: "Cliente", city: "Medellín", status: "Activo", date: "Hoy 08:45", img: "https://images.unsplash.com/photo-1494790108755-2616b612e7a7?w=40&h=40&fit=crop&crop=face" },
  { id: 3, name: "Constructora Bolívar", role: "Empresa", city: "Bogotá", status: "Activo", date: "Ayer 15:30", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=40&h=40&fit=crop" },
  { id: 4, name: "Luis Hernández", role: "Trabajador", city: "Cali", status: "Suspendido", date: "Ayer 11:20", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" },
  { id: 5, name: "Depósito El Maestro", role: "Depósito", city: "Barranquilla", status: "Pendiente verificación", date: "Hace 2 días", img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=40&h=40&fit=crop" },
];

const disputes = [
  { id: 1, job: "Remodelación cocina", client: "Ana López", worker: "Pedro Ruiz", amount: "$850.000", status: "Abierta", days: 3 },
  { id: 2, job: "Instalación eléctrica", client: "Roberto Silva", worker: "Juan Pérez", amount: "$1.200.000", status: "En revisión", days: 7 },
  { id: 3, job: "Pintura apartamento", client: "Lucía Moreno", worker: "Diego Torres", amount: "$600.000", status: "Resuelta", days: 12 },
];

const topCities = [
  { city: "Bogotá", jobs: 1847, workers: 4231, revenue: "$18.5M" },
  { city: "Medellín", jobs: 1203, workers: 2876, revenue: "$12.1M" },
  { city: "Cali", jobs: 743, workers: 1654, revenue: "$7.4M" },
  { city: "Barranquilla", jobs: 421, workers: 987, revenue: "$4.2M" },
];

const statusColor = (s: string) => {
  if (s === "Activo") return "bg-green-500/10 text-green-400 border-green-500/20";
  if (s === "Suspendido") return "bg-red-500/10 text-red-400 border-red-500/20";
  return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
};

export default function AdminPage() {
  const [tab, setTab] = useState("dashboard");
  const [search, setSearch] = useState("");
  const filtered = recentUsers.filter(u => u.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold">C</div>
            <span className="font-bold text-xl">Cubo</span>
          </Link>
          <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Panel Admin</Badge>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 text-sm">admin@cubo.co</span>
          <Link href="/"><Button variant="outline" className="border-slate-700 text-slate-300 text-sm">Ver Plataforma</Button></Link>
        </div>
      </header>

      <div className="flex">
        <aside className="w-56 bg-slate-900 border-r border-slate-800 min-h-screen p-4">
          <nav className="space-y-1">
            {[["dashboard","Dashboard"],["users","Usuarios"],["jobs","Trabajos"],["disputes","Disputas"],["payments","Pagos"],["content","Contenido"],["cities","Ciudades"]].map(([k,l])=>(
              <button key={k} onClick={()=>setTab(k)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${tab===k?"bg-orange-500 text-white":"text-slate-400 hover:text-white hover:bg-slate-800"}`}>{l}</button>
            ))}
          </nav>
        </aside>

        <main className="flex-1 p-6">
          {tab === "dashboard" && (
            <div>
              <h1 className="text-2xl font-bold mb-6">Dashboard — Resumen General</h1>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {stats.map(s=>(
                  <Card key={s.label} className="bg-slate-900 border-slate-800">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-sm">{s.label}</span>
                        <s.icon className={`w-5 h-5 ${s.color}`} />
                      </div>
                      <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                      <p className="text-xs text-slate-500 mt-1">{s.change} este mes</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <Card className="bg-slate-900 border-slate-800">
                  <CardHeader><CardTitle className="text-white text-lg">Actividad por Ciudad</CardTitle></CardHeader>
                  <CardContent>
                    {topCities.map(c=>(
                      <div key={c.city} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                        <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-orange-400" /><span>{c.city}</span></div>
                        <div className="flex gap-4 text-sm text-slate-400">
                          <span>{c.jobs} trabajos</span>
                          <span>{c.workers} trabajadores</span>
                          <span className="text-green-400 font-medium">{c.revenue}</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="bg-slate-900 border-slate-800">
                  <CardHeader><CardTitle className="text-white text-lg">Disputas Recientes</CardTitle></CardHeader>
                  <CardContent>
                    {disputes.map(d=>(
                      <div key={d.id} className="py-2 border-b border-slate-800 last:border-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium">{d.job}</span>
                          <Badge className={`text-xs ${d.status==="Resuelta"?"bg-green-500/10 text-green-400 border-green-500/20":d.status==="Abierta"?"bg-red-500/10 text-red-400 border-red-500/20":"bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}`}>{d.status}</Badge>
                        </div>
                        <div className="flex gap-3 text-xs text-slate-500">
                          <span>{d.client} vs {d.worker}</span>
                          <span className="text-orange-400">{d.amount}</span>
                          <span>{d.days} días</span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {tab === "users" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Gestión de Usuarios</h1>
                <Input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar usuario..." className="w-64 bg-slate-800 border-slate-700 text-white" />
              </div>
              <Card className="bg-slate-900 border-slate-800">
                <CardContent className="p-0">
                  <table className="w-full">
                    <thead className="border-b border-slate-800">
                      <tr className="text-left text-slate-400 text-sm">
                        <th className="px-4 py-3">Usuario</th>
                        <th className="px-4 py-3">Rol</th>
                        <th className="px-4 py-3">Ciudad</th>
                        <th className="px-4 py-3">Estado</th>
                        <th className="px-4 py-3">Registro</th>
                        <th className="px-4 py-3">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(u=>(
                        <tr key={u.id} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img src={u.img} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                              <span className="text-sm font-medium">{u.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3"><Badge className="bg-slate-800 text-slate-300 border-slate-700 text-xs">{u.role}</Badge></td>
                          <td className="px-4 py-3 text-slate-400 text-sm">{u.city}</td>
                          <td className="px-4 py-3"><Badge className={`text-xs ${statusColor(u.status)}`}>{u.status}</Badge></td>
                          <td className="px-4 py-3 text-slate-500 text-xs">{u.date}</td>
                          <td className="px-4 py-3">
                            <div className="flex gap-1">
                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-slate-400 hover:text-white"><Eye className="w-3 h-3" /></Button>
                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-green-400 hover:text-green-300"><CheckCircle className="w-3 h-3" /></Button>
                              <Button size="sm" variant="ghost" className="h-7 w-7 p-0 text-red-400 hover:text-red-300"><XCircle className="w-3 h-3" /></Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          )}

          {tab === "disputes" && (
            <div>
              <h1 className="text-2xl font-bold mb-6">Gestión de Disputas</h1>
              <div className="grid gap-4">
                {disputes.map(d=>(
                  <Card key={d.id} className="bg-slate-900 border-slate-800">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-semibold">{d.job}</h3>
                          <p className="text-slate-400 text-sm">Cliente: {d.client} · Trabajador: {d.worker}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-orange-400 font-bold">{d.amount}</p>
                          <p className="text-slate-500 text-xs">{d.days} días abierta</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge className={`${d.status==="Resuelta"?"bg-green-500/10 text-green-400 border-green-500/20":d.status==="Abierta"?"bg-red-500/10 text-red-400 border-red-500/20":"bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}`}>{d.status}</Badge>
                        <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-xs">Mediar</Button>
                        <Button size="sm" variant="outline" className="border-slate-700 text-slate-300 text-xs">Ver detalles</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {(tab === "jobs" || tab === "payments" || tab === "content" || tab === "cities") && (
            <div className="text-center py-16">
              <TrendingUp className="w-16 h-16 text-orange-400 mx-auto mb-4" />
              <h2 className="text-xl font-bold mb-2">Módulo: {tab.charAt(0).toUpperCase()+tab.slice(1)}</h2>
              <p className="text-slate-400">Este módulo está en desarrollo. Dashboard funcional disponible.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}