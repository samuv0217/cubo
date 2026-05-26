'use client';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Award, Play, CheckCircle, Star, Users, Clock, ChevronRight, Wrench, Zap, Shield, HardHat } from 'lucide-react';

const courses = [
  {
    id: 1,
    title: 'Fundamentos de Construcción y Mampostería',
    instructor: 'Carlos Mendoza',
    duration: '8 horas',
    level: 'Básico',
    students: 1240,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    alt: 'Trabajador construyendo con ladrillos y cemento',
    category: 'Estructura',
    free: true,
    badge: 'Certificado SENA',
    topics: ['Tipos de materiales', 'Mezcla de concreto', 'Levantamiento de paredes', 'Seguridad básica'],
  },
  {
    id: 2,
    title: 'Instalaciones Eléctricas Residenciales',
    instructor: 'Jorge Ramírez',
    duration: '12 horas',
    level: 'Intermedio',
    students: 890,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80',
    alt: 'Electricista instalando cableado eléctrico',
    category: 'Electricidad',
    free: true,
    badge: 'Certificado Cubo',
    topics: ['Normativa NTC 2050', 'Circuitos básicos', 'Tableros eléctricos', 'Seguridad eléctrica'],
  },
  {
    id: 3,
    title: 'Plomería y Sistemas Hidráulicos',
    instructor: 'Andrés Torres',
    duration: '10 horas',
    level: 'Básico',
    students: 760,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    alt: 'Plomero trabajando en instalación hidráulica',
    category: 'Plomería',
    free: true,
    badge: 'Certificado SENA',
    topics: ['Tipos de tuberías', 'Presión de agua', 'Instalación sanitaria', 'Reparaciones comunes'],
  },
  {
    id: 4,
    title: 'Acabados y Pintura Profesional',
    instructor: 'María González',
    duration: '6 horas',
    level: 'Básico',
    students: 1100,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&q=80',
    alt: 'Pintor profesional aplicando pintura en pared',
    category: 'Acabados',
    free: true,
    badge: 'Certificado Cubo',
    topics: ['Preparación de superficies', 'Tipos de pintura', 'Técnicas de aplicación', 'Acabados especiales'],
  },
  {
    id: 5,
    title: 'Seguridad Industrial en Construcción',
    instructor: 'Pedro Castillo',
    duration: '4 horas',
    level: 'Todos',
    students: 2300,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    alt: 'Trabajadores con equipos de seguridad en obra',
    category: 'Seguridad',
    free: true,
    badge: 'Obligatorio',
    topics: ['EPP básico', 'Riesgos laborales', 'Primeros auxilios', 'Normativa SGSST'],
  },
  {
    id: 6,
    title: 'Presupuestos y Cotizaciones de Obra',
    instructor: 'Laura Herrera',
    duration: '5 horas',
    level: 'Intermedio',
    students: 650,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
    alt: 'Profesional calculando presupuesto de construcción',
    category: 'Gestión',
    free: true,
    badge: 'Certificado Cubo',
    topics: ['APU básicos', 'Cantidades de obra', 'Análisis de precios', 'Presentación al cliente'],
  },
];

const badges = [
  { icon: Shield, title: 'Maestro Verificado', desc: 'Identidad confirmada con cédula y selfie', color: 'text-blue-400' },
  { icon: Award, title: '50 Proyectos', desc: 'Completó 50 proyectos con éxito', color: 'text-yellow-400' },
  { icon: Star, title: 'Top Calificado', desc: 'Promedio de calificación mayor a 4.8', color: 'text-orange-400' },
  { icon: CheckCircle, title: 'SENA Certificado', desc: 'Certificación SENA vinculada al perfil', color: 'text-green-400' },
  { icon: Zap, title: 'Respuesta Rápida', desc: 'Responde en menos de 1 hora', color: 'text-purple-400' },
  { icon: HardHat, title: 'Seguridad Pro', desc: 'Curso de seguridad industrial completado', color: 'text-red-400' },
];

export default function TrainingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700">
        <div className="container max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="text-orange-400" size={32} aria-hidden="true" />
            <span className="bg-orange-500/20 text-orange-400 text-sm font-semibold px-3 py-1 rounded-full">Gratuito para trabajadores</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Capacitación y Certificaciones</h1>
          <p className="text-slate-400 text-lg max-w-2xl">Mejora tus habilidades con cursos especializados en construcción. Obtén certificados que aumentan tu visibilidad y tus ingresos en Cubo.</p>
          <div className="flex flex-wrap gap-6 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">6+</div>
              <div className="text-slate-400 text-sm">Cursos disponibles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">7.000+</div>
              <div className="text-slate-400 text-sm">Trabajadores certificados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-400">100%</div>
              <div className="text-slate-400 text-sm">Gratuito</div>
            </div>
          </div>
        </div>
      </div>

      {/* SENA Alliance Banner */}
      <div className="bg-blue-900/30 border-y border-blue-700/50">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">SENA</div>
            <div>
              <div className="font-semibold">Alianza con el SENA</div>
              <div className="text-slate-400 text-sm">Vincula tu certificado SENA a tu perfil de Cubo</div>
            </div>
          </div>
          <button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            aria-label="Vincular certificado SENA al perfil"
          >
            Vincular certificado SENA
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-8">Cursos Disponibles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700 hover:border-orange-500/50 transition-all group">
              <div className="relative h-48">
                <Image
                  src={course.image}
                  alt={course.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-slate-900/90 text-orange-400 text-xs font-semibold px-2 py-1 rounded">
                  {course.category}
                </div>
                <div className="absolute top-3 right-3 bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded">
                  GRATIS
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 leading-tight">{course.title}</h3>
                <p className="text-slate-400 text-sm mb-3">Por {course.instructor}</p>
                <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                  <span className="flex items-center gap-1"><Clock size={14} aria-hidden="true" />{course.duration}</span>
                  <span className="flex items-center gap-1"><Users size={14} aria-hidden="true" />{course.students.toLocaleString()}</span>
                  <span className="flex items-center gap-1"><Star size={14} className="text-yellow-400" aria-hidden="true" />{course.rating}</span>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {course.topics.slice(0, 2).map((topic, i) => (
                    <span key={i} className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded">{topic}</span>
                  ))}
                  {course.topics.length > 2 && (
                    <span className="bg-slate-800 text-slate-400 text-xs px-2 py-1 rounded">+{course.topics.length - 2} más</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="bg-orange-500/20 text-orange-400 text-xs px-2 py-1 rounded font-semibold">{course.badge}</span>
                  <Link 
                    href={`/training/${course.id}`}
                    className="flex items-center gap-1 bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
                    aria-label={`Iniciar curso: ${course.title}`}
                  >
                    <Play size={14} aria-hidden="true" />
                    Iniciar
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges Section */}
      <div className="bg-slate-900/50 border-y border-slate-800">
        <div className="container max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold mb-4">Insignias y Reconocimientos</h2>
          <p className="text-slate-400 mb-8">Gana insignias visibles en tu perfil al completar cursos y proyectos.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {badges.map((badge, i) => (
              <div key={i} className="bg-slate-900 rounded-xl p-4 text-center border border-slate-700 hover:border-orange-500/30 transition-colors">
                <badge.icon size={32} className={`${badge.color} mx-auto mb-2`} aria-hidden="true" />
                <div className="font-semibold text-sm mb-1">{badge.title}</div>
                <div className="text-slate-500 text-xs">{badge.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container max-w-7xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">¿Eres empresa y quieres patrocinar cursos?</h2>
        <p className="text-slate-400 mb-6">Las marcas de materiales pueden patrocinar cursos y llegar a miles de trabajadores activos.</p>
        <Link href="/companies" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
          Ser patrocinador <ChevronRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
