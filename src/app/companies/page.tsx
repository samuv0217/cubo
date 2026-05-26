"use client";
import { useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Briefcase, Star, CheckCircle, ArrowRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const NAV = () => (
  <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
      <Link href="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white">C</div>
        <span className="font-bold text-xl">Cubo</span>
      </Link>
      <nav className="hidden md:flex gap-6 text-sm text-slate-400">
        <Link href="/workers" className="hover:text-white">Trabajadores</Link>
        <Link href="/jobs" className="hover:text-white">Trabajos</Link>
        <Link href="/materials" className="hover:text-white">Materiales</Link>
        <Link href="/training" className="hover:text-white">Capacitación</Link>
        <Link href="/companies" className="text-orange-400">Constructoras</Link>
        <Link href="/investment" className="hover:text-white">Inversión</Link>
      </nav>
      <div className="flex gap-2">
        <Link href="/login"><Button variant="ghost" className="text-slate-300">Iniciar Sesión</Button></Link>
        <Link href="/register"><Button className="bg-orange-500 hover:bg-orange-600">Registrarme</Button></Link>
      </div>
    </div>
  </header>
);

const companies = [
  { id: 1, name: "Constructora Bolívar SAS", nit: "900.123.456-1", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=80&h=80&fit=crop", desc: "Empresa líder en construcción residencial y comercial con más de 20 años.", specialties: ["Obra Civil","Edificios Residenciales","Centros Comerciales"], cities: ["Bogotá","Medellín","Cali"], projects: 145, rating: 4.8, reviews: 89, employees: "500+", verified: true, active: true },
  { id: 2, name: "Ingeniería y Construcción JM", nit: "800.987.654-2", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=80&h=80&fit=crop", desc: "Especialistas en obras de infraestructura vial, puentes y proyectos de gran envergadura.", specialties: ["Infraestructura Vial","Puentes","Obras Públicas"], cities: ["Barranquilla","Cartagena"], projects: 78, rating: 4.6, reviews: 45, employees: "200+", verified: true, active: true },
  { id: 3, name: "ArquiDiseño & Construcción", nit: "901.456.789-3", img: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=80&h=80&fit=crop", desc: "Firma de arquitectura y construcción enfocada en diseños innovadores y sostenibles.", specialties: ["Arquitectura Sostenible","Diseño Interior","Remodelaciones"], cities: ["Medellín","Pereira","Manizales"], projects: 93, rating: 4.9, reviews: 67, employees: "150+", verified: true, active: false },
  { id: 4, name: "Vivienda Popular Constructora", nit: "700.234.567-4", img: "https://images.unsplash.com/photo-1590725121839-892b458a74fe?w=80&h=80&fit=crop", desc: "Especializada en proyectos de Vivienda de Interés Social (VIS) y VIP.", specialties: ["VIS/VIP","Conjuntos Residenciales","Urbanización"], cities: ["Bogotá","Bucaramanga","Cúcuta"], projects: 210, rating: 4.5, reviews: 123, employees: "300+", verified: false, active: true },
];

const vacancies = [
  { id: 1, company: "Constructora Bolívar SAS", title: "Maestro de Obra Senior", type: "Tiempo completo", salary: "$3.500.000/mes", location: "Bogotá", urgent: true },
  { id: 2, company: "Ingeniería y Construcción JM", title: "Electricista Industrial", type: "Por proyecto", salary: "$150.000/día", location: "Barranquilla", urgent: false },
  { id: 3, company: "ArquiDiseño & Construcción", title: "Pintor de Acabados", type: "Temporal", salary: "$120.000/día", location: "Medellín", urgent: true },
  { id: 4, company: "Vivienda Popular Constructora", title: "Plomero Oficial", type: "Por proyecto", salary: "$130.000/día", location: "Bogotá", urgent: false },
];

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("companies");
  const [city, setCity] = useState("");
  const [form, setForm] = useState({ name:"", nit:"", rep:"", desc:"", phone:"", email:"" });

  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) &&
    (city === "" || c.cities.includes(city))
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <NAV />
      <section className="py-16 px-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20 mb-4">Módulo Constructoras</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Constructoras <span className="text-orange-500">Verificadas</span></h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-8">Conecta con las mejores constructoras. Publica vacantes y gestiona obras simultáneas desde Cubo.</p>
          <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar constructora..." className="pl-10 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
            </div>
            <select value={city} onChange={e=>setCity(e.target.value)} className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-md text-white text-sm">
              <option value="">Todas las ciudades</option>
              {["Bogotá","Medellín","Cali","Barranquilla","Cartagena","Bucaramanga"].map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-8 mt-12 max-w-lg mx-auto">
            <div><p className="text-3xl font-bold text-orange-500">320+</p><p className="text-slate-400 text-sm">Constructoras</p></div>
            <div><p className="text-3xl font-bold text-orange-500">1.200+</p><p className="text-slate-400 text-sm">Proyectos activos</p></div>
            <div><p className="text-3xl font-bold text-orange-500">8</p><p className="text-slate-400 text-sm">Ciudades</p></div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 border-b border-slate-800">
          {[["companies","Constructoras"],["vacancies","Vacantes Activas"],["register","Registrar Empresa"]].map(([k,l])=>(
            <button key={k} onClick={()=>setTab(k)} className={`pb-3 px-1 text-sm font-medium transition-colors border-b-2 -mb-px ${tab===k?"border-orange-500 text-orange-400":"border-transparent text-slate-400 hover:text-white"}`}>{l}</button>
          ))}
        </div>

        {tab === "companies" && (
          <div className="grid gap-6">
            {filtered.length === 0 && <p className="text-center text-slate-500 py-12">No se encontraron constructoras con ese filtro.</p>}
            {filtered.map(c => (
              <Card key={c.id} className="bg-slate-900 border-slate-800 hover:border-orange-500/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="relative shrink-0">
                        <img src={c.img} alt={c.name} className="w-16 h-16 rounded-xl object-cover" />
                        {c.verified && <CheckCircle className="absolute -top-1 -right-1 w-5 h-5 text-orange-500 bg-slate-900 rounded-full" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-bold text-lg">{c.name}</h3>
                          {c.active ? <Badge className="bg-green-500/10 text-green-400 border-green-500/20 text-xs">Activa</Badge> : <Badge className="bg-slate-700 text-slate-400 text-xs">En Pausa</Badge>}
                        </div>
                        <p className="text-slate-500 text-sm mb-1">NIT: {c.nit}</p>
                        <p className="text-slate-400 text-sm">{c.desc}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {c.specialties.map(s=><Badge key={s} className="bg-slate-800 text-slate-300 border-slate-700 text-xs">{s}</Badge>)}
                          {c.cities.map(ci=><Badge key={ci} className="bg-orange-500/10 text-orange-400 border-orange-500/20 text-xs"><MapPin className="w-2 h-2 mr-1 inline" />{ci}</Badge>)}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3 shrink-0">
                      <div className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /><span className="font-bold">{c.rating}</span><span className="text-slate-500 text-sm">({c.reviews})</span></div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div><p className="text-lg font-bold text-orange-400">{c.projects}</p><p className="text-xs text-slate-500">Proyectos</p></div>
                        <div><p className="text-lg font-bold text-orange-400">{c.employees}</p><p className="text-xs text-slate-500">Empleados</p></div>
                        <div><p className="text-lg font-bold text-orange-400">{c.cities.length}</p><p className="text-xs text-slate-500">Ciudades</p></div>
                      </div>
                      <div className="flex gap-2">
                        <Link href="/chat"><Button variant="outline" className="border-slate-700 text-slate-300 text-sm">Contactar</Button></Link>
                        <Link href={"/companies/"+c.id}><Button className="bg-orange-500 hover:bg-orange-600 text-sm">Ver Perfil <ArrowRight className="w-3 h-3 ml-1" /></Button></Link>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {tab === "vacancies" && (
          <div className="grid gap-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Vacantes Activas <Badge className="ml-2 bg-orange-500 text-white">{vacancies.length}</Badge></h2>
              <Link href="/register"><Button className="bg-orange-500 hover:bg-orange-600 text-sm">Publicar Vacante</Button></Link>
            </div>
            {vacancies.map(j=>(
              <Card key={j.id} className="bg-slate-900 border-slate-800 hover:border-orange-500/50 transition-colors">
                <CardContent className="p-5 flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{j.title}</h3>
                      {j.urgent && <Badge className="bg-red-500/10 text-red-400 border-red-500/20 text-xs">Urgente</Badge>}
                    </div>
                    <p className="text-slate-400 text-sm mb-2">{j.company}</p>
                    <div className="flex gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{j.location}</span>
                      <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" />{j.type}</span>
                      <span className="text-green-400 font-semibold">{j.salary}</span>
                    </div>
                  </div>
                  <Link href="/register"><Button className="bg-orange-500 hover:bg-orange-600 text-sm">Aplicar Ahora</Button></Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {tab === "register" && (
          <div className="max-w-2xl mx-auto">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Registrar Constructora en Cubo</CardTitle>
                <p className="text-slate-400 text-sm">Tarifa mensual: $80.000 COP · Comisión 3% por contratación de trabajadores</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm text-slate-400 mb-1 block">Nombre de la empresa *</label><Input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Constructora XYZ SAS" className="bg-slate-800 border-slate-700 text-white" /></div>
                  <div><label className="text-sm text-slate-400 mb-1 block">NIT *</label><Input value={form.nit} onChange={e=>setForm({...form,nit:e.target.value})} placeholder="900.123.456-1" className="bg-slate-800 border-slate-700 text-white" /></div>
                </div>
                <div><label className="text-sm text-slate-400 mb-1 block">Representante Legal *</label><Input value={form.rep} onChange={e=>setForm({...form,rep:e.target.value})} placeholder="Nombre completo" className="bg-slate-800 border-slate-700 text-white" /></div>
                <div><label className="text-sm text-slate-400 mb-1 block">Descripción de la empresa</label><textarea rows={3} value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="Tipos de obra, trayectoria, ciudades..." className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-md text-white placeholder:text-slate-500 text-sm resize-none" /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-sm text-slate-400 mb-1 block">Teléfono</label><Input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="+57 601 234 5678" className="bg-slate-800 border-slate-700 text-white" /></div>
                  <div><label className="text-sm text-slate-400 mb-1 block">Email corporativo</label><Input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="contacto@empresa.co" className="bg-slate-800 border-slate-700 text-white" /></div>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4 text-sm text-orange-300">
                  <p className="font-semibold mb-1">Beneficios de registrarse:</p>
                  <ul className="space-y-1 text-xs">
                    <li>✓ Acceso a 12.000+ trabajadores verificados</li>
                    <li>✓ Panel de gestión de múltiples obras</li>
                    <li>✓ Publicación de vacantes ilimitadas</li>
                    <li>✓ Participación en módulo de inversión inmobiliaria</li>
                  </ul>
                </div>
                <Link href="/register"><Button className="w-full bg-orange-500 hover:bg-orange-600 py-3">Registrar Empresa</Button></Link>
              </CardContent>
            </Card>
          </div>
        )}
      </section>

      <footer className="border-t border-slate-800 bg-slate-900 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p className="mb-2 text-white font-bold text-lg">Cubo</p>
          <p>© 2025 Cubo · La plataforma de construcción en Colombia</p>
        </div>
      </footer>
    </div>
  );
}