"use client";
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';

const WORKERS = [
  { id:'w1', name:'Carlos Mendoza', specialty:'Electricidad', city:'Bogota', rating:4.9, reviews:87, rate:'$45.000/hr', available:true, verified:true, projects:124, desc:'Electricista certificado con 12 anos de experiencia en instalaciones residenciales y comerciales. Especializado en cableado estructurado, paneles electricos y sistemas de seguridad.', phone:'3001234567', email:'carlos@cubo.co', portfolio:['Instalacion electrica edificio 8 pisos','Cableado residencia 500m2','Sistema solar 15kW'] },
  { id:'w2', name:'Pedro Garzon', specialty:'Plomeria', city:'Medellin', rating:4.8, reviews:63, rate:'$40.000/hr', available:true, verified:true, projects:98, desc:'Maestro plomero especializado en reparaciones de urgencia y remodelaciones de banos y cocinas.', phone:'3109876543', email:'pedro@cubo.co', portfolio:['Remodelacion bano completo','Instalacion HVAC','Red hidraulica edificio'] },
  { id:'w3', name:'Luis Herrera', specialty:'Construccion', city:'Cali', rating:4.7, reviews:112, rate:'$50.000/hr', available:false, verified:true, projects:156, desc:'Maestro de obra con experiencia en construccion de casas y edificios de hasta 5 pisos.', phone:'3155551234', email:'luis@cubo.co', portfolio:['Casa campestre 250m2','Local comercial','Edificio 4 pisos'] },
  { id:'w4', name:'Jorge Castillo', specialty:'Pintura', city:'Bogota', rating:4.6, reviews:45, rate:'$35.000/hr', available:true, verified:false, projects:67, desc:'Pintor profesional especializado en acabados de alta calidad y tecnicas decorativas.', phone:'3006543210', email:'jorge@cubo.co', portfolio:['Pintura fachada edificio','Acabados interiores oficinas','Decoracion texturizada'] },
  { id:'w5', name:'Andres Mora', specialty:'Carpinteria', city:'Barranquilla', rating:4.9, reviews:78, rate:'$55.000/hr', available:true, verified:true, projects:89, desc:'Carpintero artesanal con especializacion en muebles a medida y acabados en madera.', phone:'3202223333', email:'andres@cubo.co', portfolio:['Cocina integral en madera','Closets a medida','Escalera en roble'] },
  { id:'w6', name:'Ricardo Suarez', specialty:'Soldadura', city:'Medellin', rating:4.7, reviews:34, rate:'$60.000/hr', available:true, verified:true, projects:52, desc:'Soldador certificado en estructuras metalicas, rejas y puertas de seguridad.', phone:'3118887766', email:'ricardo@cubo.co', portfolio:['Estructura metalica galpón','Reja perimetral','Escalera caracol acero'] },
];

const REVIEWS = [
  { author: 'Maria Torres', rating: 5, date: '15 May 2026', text: 'Excelente trabajo, muy puntual y profesional. Lo recomiendo totalmente.' },
  { author: 'Juan Perez', rating: 5, date: '3 Abr 2026', text: 'Muy buen trabajo, resolvio el problema rapidamente.' },
  { author: 'Sandra Lopez', rating: 4, date: '20 Mar 2026', text: 'Buena atencion y calidad en el trabajo. Volveria a contratarlo.' },
];

export default function WorkerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [showContact, setShowContact] = useState(false);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const worker = WORKERS.find(w => w.id === params.id) || WORKERS[0];

  const handleContact = () => {
    if (!user) { router.push('/login'); return; }
    setSent(true);
    setTimeout(() => { setShowContact(false); setSent(false); setMessage(''); }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="bg-slate-900 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-orange-500">Cubo</Link>
        <nav className="flex gap-4 items-center">
          <Link href="/workers" className="text-slate-300 hover:text-white">&larr; Volver al directorio</Link>
          {user ? <Link href="/dashboard"><Button size="sm" className="bg-orange-500 hover:bg-orange-600">Dashboard</Button></Link>
            : <Link href="/login"><Button size="sm" className="bg-orange-500 hover:bg-orange-600">Ingresar</Button></Link>}
        </nav>
      </header>
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <Card className="bg-slate-900 border-slate-700">
              <CardContent className="p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
                  {worker.name.split(' ').map((n:string)=>n[0]).join('')}
                </div>
                <h1 className="text-2xl font-bold text-white">{worker.name}</h1>
                <p className="text-orange-400 mt-1">{worker.specialty}</p>
                <p className="text-slate-400 text-sm mt-1">{worker.city}, Colombia</p>
                <div className="flex justify-center gap-2 mt-3">
                  <Badge className={worker.available ? 'bg-green-600' : 'bg-slate-600'}>
                    {worker.available ? 'Disponible' : 'Ocupado'}
                  </Badge>
                  {worker.verified && <Badge variant="outline" className="border-blue-500 text-blue-400">Verificado</Badge>}
                </div>
                <div className="mt-4 p-3 bg-slate-800 rounded">
                  <p className="text-2xl font-bold text-orange-400">{worker.rate}</p>
                  <p className="text-slate-400 text-xs">Tarifa de referencia</p>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                  <div className="bg-slate-800 rounded p-2">
                    <p className="text-yellow-400 font-bold">{worker.rating}</p>
                    <p className="text-slate-400 text-xs">Calificacion</p>
                  </div>
                  <div className="bg-slate-800 rounded p-2">
                    <p className="text-white font-bold">{worker.projects}</p>
                    <p className="text-slate-400 text-xs">Proyectos</p>
                  </div>
                </div>
                <Button className="w-full mt-4 bg-orange-500 hover:bg-orange-600" onClick={()=>setShowContact(true)}>Contactar / Contratar</Button>
                {showContact && (
                  <div className="mt-4 p-4 bg-slate-800 rounded text-left">
                    {sent ? (
                      <p className="text-green-400 text-center">Mensaje enviado! El trabajador se comunicara pronto.</p>
                    ) : (
                      <>
                        <p className="text-white text-sm mb-2">Describe tu necesidad:</p>
                        <Textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Hola, necesito ayuda con..." className="bg-slate-700 border-slate-600 text-white mb-2 text-sm" rows={3} />
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-orange-500 hover:bg-orange-600 flex-1" onClick={handleContact}>Enviar</Button>
                          <Button size="sm" variant="ghost" onClick={()=>setShowContact(false)} className="text-slate-400">Cancelar</Button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-2 space-y-4">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader><CardTitle className="text-white">Sobre mi</CardTitle></CardHeader>
              <CardContent><p className="text-slate-300">{worker.desc}</p></CardContent>
            </Card>
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader><CardTitle className="text-white">Portafolio</CardTitle></CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-2">
                  {worker.portfolio.map((p:string, i:number) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-slate-800 rounded">
                      <div className="w-10 h-10 bg-orange-500/20 rounded flex items-center justify-center text-orange-400">📷</div>
                      <p className="text-slate-300 text-sm">{p}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader><CardTitle className="text-white">Resenas ({REVIEWS.length})</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {REVIEWS.map((r, i) => (
                  <div key={i} className="p-3 bg-slate-800 rounded">
                    <div className="flex justify-between mb-1">
                      <p className="text-white font-medium text-sm">{r.author}</p>
                      <span className="text-yellow-400 text-sm">{Array.from({length:r.rating}).map((_,j)=><span key={j}>★</span>)}</span>
                    </div>
                    <p className="text-slate-400 text-xs mb-1">{r.date}</p>
                    <p className="text-slate-300 text-sm">{r.text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
