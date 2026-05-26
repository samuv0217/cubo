"use client"

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, MapPin, Clock, Briefcase, Search, SlidersHorizontal } from "lucide-react";

const jobs = [
  {id:1,title:"Remodelacion de cocina completa",type:"Acabados",city:"Bogota, Chapinero",budget:"$4.000.000 - $6.000.000",date:"1 Jun 2026",mode:"Contratacion directa",desc:"Necesito remodelar cocina de 12m2. Incluye cambio de ceramica, instalacion de gabinetes y pintura.",img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",bids:7,status:"Abierto"},
  {id:2,title:"Instalacion electrica apartamento nuevo",type:"Electricidad",city:"Medellin, El Poblado",budget:"$800.000 - $1.500.000",date:"25 May 2026",mode:"Subasta inversa",desc:"Instalacion completa red electrica apartamento 65m2. Requiere certificacion RETIE.",img:"https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&q=80",bids:12,status:"Abierto"},
  {id:3,title:"Construccion cuarto adicional",type:"Obra gris",city:"Cali, Ciudad Jardin",budget:"$8.000.000 - $12.000.000",date:"10 Jun 2026",mode:"Contratacion directa",desc:"Construccion cuarto 16m2 en segundo piso. Estructura en concreto reforzado con cubierta.",img:"https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80",bids:3,status:"Abierto"}
];

const statusColors: Record<string, string> = {
  "Abierto": "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  "En progreso": "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "Completado": "bg-slate-500/10 text-slate-500 border-slate-500/20"
};

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border" role="banner">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2" aria-label="Cubo inicio">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center font-black text-white text-sm" aria-hidden="true">C</div>
            <span className="font-black text-lg text-primary">Cubo</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button variant="outline" className="rounded-xl px-4 py-2 text-sm">Mi panel</Button>
            </Link>
            <Link href="/jobs/new">
              <Button className="font-semibold px-4 py-2 rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-primary/20">
                <PlusCircle className="w-4 h-4" />Publicar obra
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" className="container max-w-7xl mx-auto px-4 py-8">
        <section className="text-center mb-10" aria-labelledby="jobs-title">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-4">
            <Briefcase className="w-3.5 h-3.5" /> Proyectos activos en Colombia
          </div>
          <h1 id="jobs-title" className="text-4xl lg:text-5xl font-black mb-4 tracking-tight">Proyectos de <span className="text-primary">Construcción</span></h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">Encuentra el proyecto perfecto para tu especialidad o publica tu obra ahora.</p>
        </section>

        <section className="mb-8" aria-label="Busqueda y filtros">
          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="search" 
                placeholder="Buscar por ciudad o especialidad..." 
                className="w-full pl-11 pr-4 py-3 bg-card border border-border rounded-xl text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" 
              />
            </div>
            <Button variant="outline" className="border-border px-4 rounded-xl flex items-center gap-2 h-auto py-3">
              <SlidersHorizontal className="w-4 h-4" /> Filtros
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Todos","Obra gris","Acabados","Electricidad","Plomeria","Pintura"].map((f)=>(
              <button key={f} className={(f==="Todos"?"bg-primary text-white":"bg-card text-muted-foreground border border-border")+" px-4 py-1.5 rounded-full text-xs font-bold transition-all"}>
                {f}
              </button>
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job)=>(
            <article key={job.id} className="bg-card border border-border rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img src={job.img} alt={job.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-ai-hint="construction project" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge className="bg-white/90 text-primary border-none">{job.type}</Badge>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h2 className="font-bold text-white leading-tight">{job.title}</h2>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-1"><MapPin className="h-3 w-3" />{job.city}</div>
                  <div className="flex items-center gap-1"><Clock className="h-3 w-3" />{job.date}</div>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{job.desc}</p>
                <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Presupuesto</p>
                    <p className="text-sm font-black text-primary">{job.budget}</p>
                  </div>
                  <Button size="sm" className="rounded-xl font-bold">Ver Obra</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
