"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const WORKERS = [
  { id:'w1', name:'Carlos Mendoza', specialty:'Electricidad', city:'Bogota', rating:4.9, reviews:87, rate:'$45.000/hr', available:true, verified:true, projects:124, desc:'Electricista certificado con 12 anos de experiencia en instalaciones residenciales y comerciales.' },
  { id:'w2', name:'Pedro Garzon', specialty:'Plomeria', city:'Medellin', rating:4.8, reviews:63, rate:'$40.000/hr', available:true, verified:true, projects:98, desc:'Maestro plomero especializado en reparaciones de urgencia y remodelaciones.' },
  { id:'w3', name:'Luis Herrera', specialty:'Construccion', city:'Cali', rating:4.7, reviews:112, rate:'$50.000/hr', available:false, verified:true, projects:156, desc:'Maestro de obra con experiencia en construccion de casas y edificios.' },
  { id:'w4', name:'Jorge Castillo', specialty:'Pintura', city:'Bogota', rating:4.6, reviews:45, rate:'$35.000/hr', available:true, verified:false, projects:67, desc:'Pintor profesional especializado en acabados de alta calidad y tecnicas decorativas.' },
  { id:'w5', name:'Andres Mora', specialty:'Carpinteria', city:'Barranquilla', rating:4.9, reviews:78, rate:'$55.000/hr', available:true, verified:true, projects:89, desc:'Carpintero artesanal con especializacion en muebles a medida y acabados en madera.' },
  { id:'w6', name:'Ricardo Suarez', specialty:'Soldadura', city:'Medellin', rating:4.7, reviews:34, rate:'$60.000/hr', available:true, verified:true, projects:52, desc:'Soldador certificado en estructuras metalicas y puertas de seguridad.' },
  { id:'w7', name:'Fabian Torres', specialty:'Ceramica', city:'Bogota', rating:4.8, reviews:56, rate:'$38.000/hr', available:false, verified:true, projects:73, desc:'Pegador de ceramica y porcelana con especialidad en banos y cocinas.' },
  { id:'w8', name:'Mario Vargas', specialty:'Estuco', city:'Cali', rating:4.5, reviews:29, rate:'$32.000/hr', available:true, verified:false, projects:41, desc:'Estuquista experto en cielos rasos, molduras y acabados texturizados.' },
];

const SPECIALTIES = ['Todas', 'Electricidad', 'Plomeria', 'Construccion', 'Pintura', 'Carpinteria', 'Soldadura', 'Ceramica', 'Estuco'];
const CITIES = ['Todas', 'Bogota', 'Medellin', 'Cali', 'Barranquilla'];

export default function WorkersPage() {
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('Todas');
  const [city, setCity] = useState('Todas');
  const [minRating, setMinRating] = useState('0');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const { user } = useAuth();

  const filtered = WORKERS.filter(w => {
    if (search && !w.name.toLowerCase().includes(search.toLowerCase()) && !w.specialty.toLowerCase().includes(search.toLowerCase())) return false;
    if (specialty !== 'Todas' && w.specialty !== specialty) return false;
    if (city !== 'Todas' && w.city !== city) return false;
    if (parseFloat(minRating) > 0 && w.rating < parseFloat(minRating)) return false;
    if (onlyAvailable && !w.available) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="bg-slate-900 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-orange-500">Cubo</Link>
        <nav className="flex gap-4">
          <Link href="/workers" className="text-orange-400">Trabajadores</Link>
          <Link href="/jobs" className="text-slate-300 hover:text-white">Trabajos</Link>
          <Link href="/materials" className="text-slate-300 hover:text-white">Materiales</Link>
          {user ? <Link href="/dashboard"><Button size="sm" className="bg-orange-500 hover:bg-orange-600">Dashboard</Button></Link>
            : <Link href="/login"><Button size="sm" className="bg-orange-500 hover:bg-orange-600">Ingresar</Button></Link>}
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-white mb-2">Directorio de Trabajadores</h1>
        <p className="text-slate-400 mb-6">{filtered.length} profesionales encontrados</p>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
          <Input placeholder="Buscar por nombre o especialidad..." value={search} onChange={e=>setSearch(e.target.value)} className="md:col-span-2 bg-slate-800 border-slate-600 text-white" />
          <Select value={specialty} onValueChange={setSpecialty}>
            <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
              <SelectValue placeholder="Especialidad" />
            </SelectTrigger>
            <SelectContent>
              {SPECIALTIES.map(s=><SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
              <SelectValue placeholder="Ciudad" />
            </SelectTrigger>
            <SelectContent>
              {CITIES.map(c=><SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button variant={onlyAvailable?'default':'outline'} onClick={()=>setOnlyAvailable(!onlyAvailable)} className={onlyAvailable?'bg-orange-500 hover:bg-orange-600':'border-slate-600 text-slate-300'}>
            {onlyAvailable ? 'Disponibles' : 'Todos'}
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(worker => (
            <Link key={worker.id} href={`/workers/${worker.id}`}>
              <Card className="bg-slate-900 border-slate-700 hover:border-orange-500 transition-colors cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg">
                        {worker.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{worker.name}</p>
                        <p className="text-orange-400 text-sm">{worker.specialty}</p>
                      </div>
                    </div>
                    <Badge className={worker.available ? 'bg-green-600' : 'bg-slate-600'}>
                      {worker.available ? 'Disponible' : 'Ocupado'}
                    </Badge>
                  </div>
                  <p className="text-slate-400 text-xs mb-3 line-clamp-2">{worker.desc}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-yellow-400">★ {worker.rating} ({worker.reviews})</span>
                    <span className="text-slate-400">{worker.city}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-orange-400 font-medium text-sm">{worker.rate}</span>
                    {worker.verified && <Badge variant="outline" className="border-blue-500 text-blue-400 text-xs">Verificado</Badge>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-400 text-lg">No se encontraron trabajadores con esos filtros</p>
            <Button variant="outline" onClick={()=>{setSearch('');setSpecialty('Todas');setCity('Todas');}} className="mt-4 border-orange-500 text-orange-500">Limpiar filtros</Button>
          </div>
        )}
      </main>
    </div>
  );
}
