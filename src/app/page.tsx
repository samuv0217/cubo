
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  HardHat, Wrench, Package, Building2, Users, Star, 
  ArrowRight, Shield, Zap, MapPin, CheckCircle2,
  TrendingUp, Award
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-orange-500 focus:text-white focus:rounded-lg focus:font-semibold">
        Saltar al contenido principal
      </a>
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50" role="banner">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group" aria-label="Cubo - Inicio">
            <div className="w-9 h-9 bg-orange-500 rounded-xl flex items-center justify-center font-black text-white text-lg shadow-lg shadow-orange-500/40 group-hover:scale-110 transition-transform" aria-hidden="true">C</div>
            <span className="font-black text-xl tracking-tight">Cubo</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
            <Link href="/materials" className="text-slate-400 hover:text-white font-medium transition-colors text-sm focus:outline-none focus:text-orange-400">Materiales</Link>
            <Link href="/workers" className="text-slate-400 hover:text-white font-medium transition-colors text-sm focus:outline-none focus:text-orange-400">Trabajadores</Link>
            <Link href="/training" className="text-slate-400 hover:text-white font-medium transition-colors text-sm focus:outline-none focus:text-orange-400">Capacitación</Link>
            <Link href="/companies" className="text-slate-400 hover:text-white font-medium transition-colors text-sm focus:outline-none focus:text-orange-400">Constructoras</Link>
            <Link href="/investment" className="text-slate-400 hover:text-white font-medium transition-colors text-sm focus:outline-none focus:text-orange-400">Inversión</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login"><Button variant="ghost" className="text-slate-300 hover:text-white text-sm font-medium hidden sm:flex">Iniciar Sesión</Button></Link>
            <Link href="/register"><Button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all">Registrarme</Button></Link>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="relative min-h-screen flex items-center pt-20" aria-label="Sección principal">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950" aria-hidden="true" />
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/8 rounded-full blur-3xl" />
          </div>
          <div className="absolute inset-0 opacity-5" aria-hidden="true" style={{backgroundImage: 'linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
          <div className="relative container max-w-7xl mx-auto px-4 py-20">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-semibold mb-8">
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" aria-hidden="true" />
                  La plataforma #1 de construcción en Colombia
                </div>
                <h1 className="text-5xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                  Construye con{" "}<span className="text-orange-500">Confianza</span>,<br />
                  Conecta con{" "}<span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">Expertos.</span>
                </h1>
                <p className="text-lg text-slate-400 leading-relaxed mb-10 max-w-xl">
                  Cubo conecta maestros, plomeros, electricistas y toda la cadena de construcción con clientes e inversionistas. Gestión de obra, pagos seguros en escrow y materiales en un solo lugar.
                </p>
                <div className="flex flex-wrap gap-4 mb-12">
                  <Link href="/register?type=client"><Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all group">Empezar mi obra<ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" /></Button></Link>
                  <Link href="/register?type=worker"><Button variant="outline" className="border-slate-600 hover:border-orange-500/50 text-white font-bold px-8 py-4 rounded-xl text-base bg-slate-800/50 hover:bg-slate-700/50 transition-all">Soy Trabajador</Button></Link>
                </div>
                <div className="flex flex-wrap gap-6">
                  {[{value:'12.000+',label:'Trabajadores activos'},{value:'98%',label:'Satisfacción'},{value:'8 ciudades',label:'En Colombia'}].map((stat)=>(
                    <div key={stat.label} className="text-center">
                      <div className="text-2xl font-black text-orange-400">{stat.value}</div>
                      <div className="text-xs text-slate-500 font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative" aria-hidden="true">
                <div className="relative rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80" alt="Maestro de construcción trabajando en una obra en Colombia" className="w-full h-[480px] object-cover" loading="eager" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-slate-900/90 border border-slate-700 backdrop-blur-md p-4 rounded-2xl">
                    <div className="flex items-center gap-3 mb-2">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Carlos Moreno, maestro de obra" className="w-10 h-10 rounded-full object-cover border-2 border-orange-500" />
                      <div><p className="font-bold text-sm text-white">Carlos Moreno</p><p className="text-xs text-slate-400">Maestro de Obra · Bogotá</p></div>
                      <div className="ml-auto flex items-center gap-1 bg-orange-500/20 px-2 py-1 rounded-lg"><Star className="w-3 h-3 text-orange-400 fill-orange-400" aria-hidden="true" /><span className="text-xs font-bold text-orange-400">4.9</span></div>
                    </div>
                    <p className="text-xs text-slate-400">Disponible ahora · 127 proyectos completados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 border-t border-slate-800/50 bg-slate-950/50">
            <div className="container max-w-7xl mx-auto px-4 py-4">
              <p className="text-center text-xs text-slate-600 font-medium mb-3">ALIADOS ESTRATÉGICOS</p>
              <div className="flex flex-wrap justify-center gap-8 opacity-40" aria-label="Nuestros aliados">
                {['SENA','Argos','Homecenter','Constructora Bolívar','Camacol'].map((brand)=>(<span key={brand} className="text-slate-400 font-bold text-sm">{brand}</span>))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 border-y border-slate-800/50 bg-slate-900/30" aria-label="Estadísticas">
          <div className="container max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                {icon:Users,value:'12.500+',label:'Trabajadores verificados',color:'text-orange-400'},
                {icon:Building2,value:'3.200+',label:'Proyectos completados',color:'text-amber-400'},
                {icon:Award,value:'4.8 / 5',label:'Calificación promedio',color:'text-green-400'},
                {icon:MapPin,value:'8 ciudades',label:'Cobertura en Colombia',color:'text-blue-400'},
              ].map((stat)=>(
                <div key={stat.label} className="text-center p-6 rounded-2xl bg-slate-800/30 border border-slate-700/50 hover:border-orange-500/20 transition-all">
                  <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} aria-hidden="true" />
                  <div className={`text-3xl font-black mb-1 ${stat.color}`}>{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="caracteristicas" className="py-24 px-4" aria-labelledby="features-title">
          <div className="container max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-4">
                <Zap className="w-3 h-3" aria-hidden="true" /> Todo en una sola plataforma
              </div>
              <h2 id="features-title" className="text-4xl lg:text-5xl font-black mb-4">Más que una app,<br /><span className="text-orange-500">un ecosistema de construcción</span></h2>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">Conectamos todos los actores del sector: trabajadores, clientes, materiales, constructoras e inversionistas.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {icon:HardHat,title:'Trabajadores Verificados',desc:'Maestros, plomeros, electricistas con verificación de identidad, portafolio y calificaciones reales de clientes anteriores.',img:'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&q=80',alt:'Trabajadores de construcción verificados',color:'from-orange-500/20 to-transparent',bc:'bg-orange-500/10 text-orange-400',badge:'Trabajadores'},
                {icon:Shield,title:'Pagos Seguros en Escrow',desc:'Tu dinero protegido en custodia. Se libera por etapas solo cuando apruebas cada avance de la obra con fotos de evidencia.',img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&q=80',alt:'Pago seguro con tarjeta en plataforma digital',color:'from-green-500/20 to-transparent',bc:'bg-green-500/10 text-green-400',badge:'Seguridad'},
                {icon:Package,title:'Catálogo de Materiales',desc:'Cemento, varilla, pintura, tuberías y más. Pide directamente a depósitos aliados con precios especiales para usuarios Cubo.',img:'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&q=80',alt:'Materiales de construcción en depósito',color:'from-blue-500/20 to-transparent',bc:'bg-blue-500/10 text-blue-400',badge:'Materiales'},
                {icon:MapPin,title:'Mapa de Trabajadores',desc:'Encuentra maestros disponibles cerca de tu obra en tiempo real. Filtra por especialidad, calificación y precio por hora.',img:'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80',alt:'Vista aérea de ciudad colombiana para geolocalización',color:'from-purple-500/20 to-transparent',bc:'bg-purple-500/10 text-purple-400',badge:'Geolocalización'},
                {icon:TrendingUp,title:'Módulo de Inversión',desc:'Conecta propietarios de terrenos con inversionistas y constructoras. IA de Gemini analiza oportunidades y genera resúmenes.',img:'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=80',alt:'Terreno disponible para inversión inmobiliaria',color:'from-amber-500/20 to-transparent',bc:'bg-amber-500/10 text-amber-400',badge:'Inversión'},
                {icon:Award,title:'Certificaciones SENA',desc:'Los trabajadores vinculan sus certificados SENA, acceden a cursos de capacitación y ganan insignias visibles en su perfil.',img:'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80',alt:'Trabajador recibiendo certificación y capacitación',color:'from-red-500/20 to-transparent',bc:'bg-red-500/10 text-red-400',badge:'Capacitación'},
              ].map((f)=>(
                <article key={f.title} className="group bg-slate-900/50 border border-slate-800 rounded-3xl overflow-hidden hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img src={f.img} alt={f.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${f.color}`} aria-hidden="true" />
                    <div className="absolute top-4 left-4"><span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${f.bc}`}>{f.badge}</span></div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center" aria-hidden="true"><f.icon className="w-5 h-5 text-orange-400" /></div>
                      <h3 className="font-bold text-lg">{f.title}</h3>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como-funciona" className="py-24 px-4 bg-slate-900/30" aria-labelledby="howto-title">
          <div className="container max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 id="howto-title" className="text-4xl lg:text-5xl font-black mb-4">Simple como <span className="text-orange-500">3 pasos</span></h2>
              <p className="text-slate-400 text-lg max-w-xl mx-auto">Desde publicar tu proyecto hasta ver los resultados. Sin complicaciones.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {step:'01',title:'Publica tu obra',desc:'Describe el trabajo, sube fotos del lugar, indica la ubicación exacta y el presupuesto. ¡En menos de 5 minutos!',img:'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=500&q=80',alt:'Persona publicando proyecto de construcción en app'},
                {step:'02',title:'Elige al experto',desc:'Recibe propuestas de maestros calificados cercanos. Revisa portafolio, calificaciones y elige con chat directo.',img:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80',alt:'Maestro constructor colombiano mostrando trabajo'},
                {step:'03',title:'Paga con seguridad',desc:'Deposita en escrow, recibe fotos del avance por etapas y libera el pago solo cuando estés satisfecho.',img:'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=500&q=80',alt:'Construcción de proyecto terminado exitosamente'},
              ].map((step,i)=>(
                <div key={step.step} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-orange-500/30 transition-all">
                  <div className="relative h-52">
                    <img src={step.img} alt={step.alt} className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" aria-hidden="true" />
                    <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-orange-500/40" aria-hidden="true">{step.step}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-black text-xl mb-3">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 px-4" aria-labelledby="cta-title">
          <div className="container max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-orange-500/20 via-slate-900 to-amber-500/10 border border-orange-500/30 rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" aria-hidden="true" style={{backgroundImage:'radial-gradient(circle at 50% 50%, #F97316 0%, transparent 70%)'}} />
              <div className="relative">
                <h2 id="cta-title" className="text-4xl lg:text-5xl font-black mb-4">¿Listo para construir <span className="text-orange-500">sin límites?</span></h2>
                <p className="text-slate-400 text-lg mb-8 max-w-2xl mx-auto">Únete a miles de colombianos que ya están transformando la industria de la construcción con Cubo.</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/jobs/new"><Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-base shadow-xl shadow-orange-500/30 hover:-translate-y-0.5 transition-all">Publicar mi primer proyecto<ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" /></Button></Link>
                  <Link href="/register?type=worker"><Button variant="outline" className="border-slate-600 hover:border-orange-500/50 text-white font-bold px-8 py-4 rounded-xl text-base bg-transparent hover:bg-slate-800/50 transition-all"><HardHat className="mr-2 w-5 h-5" aria-hidden="true" />Soy trabajador</Button></Link>
                </div>
                <p className="text-xs text-slate-500 mt-6"><CheckCircle2 className="inline w-3.5 h-3.5 text-green-400 mr-1" aria-hidden="true" />Sin comisiones hasta tu primer proyecto completado</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4" role="contentinfo">
        <div className="container max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4"><div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-black text-white" aria-hidden="true">C</div><span className="font-black text-lg">Cubo</span></div>
              <p className="text-sm text-slate-500 leading-relaxed">La plataforma digital que transforma la construcción en Colombia.</p>
            </div>
            <div>
              <h3 className="font-bold text-sm mb-4 text-slate-200">Plataforma</h3>
              <ul className="space-y-2">
                <li><Link href="/workers" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Trabajadores</Link></li>
                <li><Link href="/jobs/new" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Publicar obra</Link></li>
                <li><Link href="/materials" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Materiales</Link></li>
                <li><Link href="/investment" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Inversión</Link></li>
                <li><Link href="/training" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Capacitación</Link></li>
                <li><Link href="/companies" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Constructoras</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-sm mb-4 text-slate-200">Recursos</h3>
              <ul className="space-y-2">
                <li><Link href="/chat" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Chat</Link></li>
                <li><Link href="/contracts" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Contratos</Link></li>
                <li><Link href="/reviews" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Calificaciones</Link></li>
                <li><Link href="/admin" className="text-sm text-slate-500 hover:text-orange-400 transition-colors focus:outline-none focus:text-orange-400">Admin</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-600">© 2026 Cubo. Todos los derechos reservados. Hecho en Colombia 🇨🇴</p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-600 hover:text-orange-400 text-xs transition-colors">PSE</a>
              <a href="#" className="text-slate-600 hover:text-orange-400 text-xs transition-colors">Nequi</a>
              <a href="#" className="text-slate-600 hover:text-orange-400 text-xs transition-colors">Bancolombia</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}