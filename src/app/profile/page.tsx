'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, Star, MapPin, Clock, Award, Edit2, CheckCircle, Briefcase, Phone, Mail, Plus, Shield } from 'lucide-react';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews' | 'certifications'>('portfolio');

  const worker = {
    name: 'Carlos Moreno',
    role: 'Maestro de Obra',
    city: 'Bogot\u00e1, Colombia',
    rating: 4.9,
    reviews: 127,
    projects: 89,
    memberSince: '2024',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    specialties: ['Estructura', 'Acabados', 'Remodelaci\u00f3n', 'Mampostería'],
    hourlyRate: 80000,
    bio: 'Maestro de obra con 15 a\u00f1os de experiencia en construcci\u00f3n residencial y comercial. Especializado en estructuras en concreto, mampostería y acabados de alta calidad. Trabajo con cuadrilla propia de 4 oficiales.',
    availability: 'Disponible lun-s\u00e1b 7am-5pm',
    verified: true,
    badges: ['Maestro Verificado', '50+ Proyectos', 'Top Calificado'],
    portfolio: [
      { img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80', alt: 'Construcci\u00f3n de casa de dos pisos', title: 'Casa 2 pisos - Bogot\u00e1' },
      { img: 'https://images.unsplash.com/photo-1590725121839-892b458a74fe?w=400&q=80', alt: 'Remodelaci\u00f3n de cocina moderna', title: 'Remodelaci\u00f3n cocina' },
      { img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80', alt: 'Estructura de concreto en construcci\u00f3n', title: 'Estructura concreto' },
      { img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80', alt: 'Acabados y pintura terminados', title: 'Acabados completos' },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Profile Header */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-900 pt-8 pb-0">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap items-start gap-6 mb-6">
            <div className="relative">
              <Image
                src={worker.avatar}
                alt={`Foto de perfil de ${worker.name}`}
                width={120}
                height={120}
                className="rounded-2xl object-cover border-4 border-orange-500/50"
              />
              <button
                className="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors"
                aria-label="Cambiar foto de perfil"
              >
                <Camera size={14} aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{worker.name}</h1>
                {worker.verified && (
                  <span className="flex items-center gap-1 bg-blue-900/50 text-blue-300 text-xs px-2 py-1 rounded-full">
                    <CheckCircle size={12} aria-hidden="true" /> Verificado
                  </span>
                )}
              </div>
              <p className="text-orange-400 font-semibold mb-2">{worker.role}</p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-3">
                <span className="flex items-center gap-1"><MapPin size={14} aria-hidden="true" />{worker.city}</span>
                <span className="flex items-center gap-1"><Clock size={14} aria-hidden="true" />{worker.availability}</span>
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">{worker.rating}</div>
                  <div className="flex justify-center"><Star size={14} fill="#F97316" className="text-orange-400" aria-hidden="true" /></div>
                  <div className="text-xs text-slate-400">{worker.reviews} rese\u00f1as</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{worker.projects}</div>
                  <div className="text-xs text-slate-400">Proyectos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">${worker.hourlyRate.toLocaleString('es-CO')}</div>
                  <div className="text-xs text-slate-400">COP/hora</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Link href="/jobs/new" className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                <Briefcase size={16} aria-hidden="true" /> Contratar
              </Link>
              <Link href="/chat" className="flex items-center gap-2 border border-slate-600 hover:border-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
                <Mail size={16} aria-hidden="true" /> Mensaje
              </Link>
              <button className="flex items-center gap-2 border border-slate-700 hover:border-slate-500 text-slate-400 px-4 py-2 rounded-lg text-sm transition-colors">
                <Edit2 size={16} aria-hidden="true" /> Editar perfil
              </button>
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-6">
            {worker.badges.map((badge, i) => (
              <span key={i} className="flex items-center gap-1 bg-orange-500/20 text-orange-300 text-xs px-3 py-1 rounded-full border border-orange-500/30">
                <Award size={12} aria-hidden="true" /> {badge}
              </span>
            ))}
          </div>

          {/* Specialties */}
          <div className="flex flex-wrap gap-2 mb-6">
            {worker.specialties.map((spec, i) => (
              <span key={i} className="bg-slate-800 text-slate-300 text-xs px-3 py-1 rounded-full border border-slate-700">{spec}</span>
            ))}
          </div>

          {/* Bio */}
          <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
            <p className="text-slate-300 text-sm leading-relaxed">{worker.bio}</p>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-slate-700" role="tablist">
            {[['portfolio', 'Portafolio'], ['reviews', 'Rese\u00f1as'], ['certifications', 'Certificaciones']].map(([tab, label]) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`px-6 py-4 text-sm font-semibold border-b-2 -mb-px transition-colors ${
                  activeTab === tab ? 'border-orange-500 text-orange-400' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >{label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="container max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'portfolio' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Fotos de trabajos anteriores</h2>
              <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-lg text-sm transition-colors" aria-label="Agregar foto al portafolio">
                <Plus size={16} aria-hidden="true" /> Agregar foto
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {worker.portfolio.map((item, i) => (
                <div key={i} className="group relative rounded-xl overflow-hidden aspect-square">
                  <Image src={item.img} alt={item.alt} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-3 left-3 text-sm font-semibold">{item.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="text-4xl font-bold text-orange-400">{worker.rating}</div>
              <div>
                <div className="flex">{[1,2,3,4,5].map(i => <Star key={i} size={18} fill={i <= Math.floor(worker.rating) ? '#F97316' : 'none'} className={i <= Math.floor(worker.rating) ? 'text-orange-400' : 'text-slate-600'} aria-hidden="true" />)}</div>
                <div className="text-slate-400 text-sm">{worker.reviews} calificaciones</div>
              </div>
            </div>
            <div className="text-center py-12 text-slate-500">
              <Star size={40} className="mx-auto mb-3 opacity-30" aria-hidden="true" />
              <p>Las rese\u00f1as completas se muestran en el m\u00f3dulo de Rese\u00f1as</p>
              <Link href="/reviews" className="mt-3 inline-block text-orange-400 hover:text-orange-300 text-sm transition-colors">Ver todas las rese\u00f1as</Link>
            </div>
          </div>
        )}

        {activeTab === 'certifications' && (
          <div className="space-y-4">
            <div className="bg-slate-900 rounded-xl p-5 border border-blue-700/50 flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center font-bold flex-shrink-0">SENA</div>
              <div className="flex-1">
                <div className="font-bold mb-1">T\u00e9cnico en Construcci\u00f3n e Infraestructura</div>
                <div className="text-slate-400 text-sm">SENA \u2022 C\u00f3digo: 93120093</div>
                <div className="text-green-400 text-xs mt-1 flex items-center gap-1"><CheckCircle size={12} aria-hidden="true" /> Verificado y vinculado al perfil</div>
              </div>
            </div>
            <div className="bg-slate-900 rounded-xl p-5 border border-orange-700/50 flex items-start gap-4">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield size={20} aria-hidden="true" />
              </div>
              <div className="flex-1">
                <div className="font-bold mb-1">Seguridad Industrial en Construcci\u00f3n</div>
                <div className="text-slate-400 text-sm">Cubo \u2022 Completado: 2026-03-15</div>
                <div className="text-orange-400 text-xs mt-1 flex items-center gap-1"><Award size={12} aria-hidden="true" /> Insignia Seguridad Pro</div>
              </div>
            </div>
            <button className="w-full border border-dashed border-slate-700 hover:border-orange-500 rounded-xl p-5 text-slate-500 hover:text-orange-400 transition-colors flex items-center justify-center gap-2" aria-label="Agregar nueva certificaci\u00f3n">
              <Plus size={18} aria-hidden="true" /> Agregar certificaci\u00f3n
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
