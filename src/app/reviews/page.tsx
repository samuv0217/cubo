'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Star, ThumbsUp, Flag, ChevronDown } from 'lucide-react';

const reviews = [
  {
    id: 1, reviewer: 'Ana Mar\u00eda Torres', reviewerImg: 'https://images.unsplash.com/photo-1494790108755-2616b7a77b0e?w=100&q=80',
    reviewed: 'Carlos Moreno', reviewedImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    type: 'cliente_a_trabajador', date: '2026-05-20', job: 'Remodelaci\u00f3n Ba\u00f1o',
    rating: 5, punctuality: 5, quality: 5, communication: 5, cleanliness: 4,
    comment: 'Excelente trabajo! Carlos lleg\u00f3 puntual, trabaj\u00f3 con mucho cuidado y dej\u00f3 todo limpio. El ba\u00f1o qued\u00f3 hermoso. 100% recomendado.',
    helpful: 8,
  },
  {
    id: 2, reviewer: 'Roberto S\u00e1nchez', reviewerImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    reviewed: 'Mar\u00eda L\u00f3pez', reviewedImg: 'https://images.unsplash.com/photo-1494790108755-2616b7a77b0e?w=100&q=80',
    type: 'cliente_a_trabajador', date: '2026-05-18', job: 'Pintura Interior',
    rating: 4, punctuality: 4, quality: 5, communication: 4, cleanliness: 5,
    comment: 'Muy buen trabajo. La pintura qued\u00f3 perfecta, los colores exactos como los ped\u00ed. Recomendada.',
    helpful: 5,
  },
  {
    id: 3, reviewer: 'Carlos Moreno', reviewerImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    reviewed: 'Ana Mar\u00eda Torres', reviewedImg: 'https://images.unsplash.com/photo-1494790108755-2616b7a77b0e?w=100&q=80',
    type: 'trabajador_a_cliente', date: '2026-05-20', job: 'Remodelaci\u00f3n Ba\u00f1o',
    rating: 5, clarity: 5, payment: 5, treatment: 5,
    comment: 'Ana fue una clienta excelente. Muy clara en sus instrucciones, pag\u00f3 puntual y siempre amable. Encantado de trabajar nuevamente.',
    helpful: 3,
  },
];

function StarRating({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-400">{label}</span>
      <div className="flex items-center gap-1">
        {[1,2,3,4,5].map(i => (
          <Star key={i} size={12} fill={i <= value ? '#F97316' : 'none'} className={i <= value ? 'text-orange-400' : 'text-slate-600'} aria-hidden="true" />
        ))}
        <span className="text-slate-400 ml-1">{value}.0</span>
      </div>
    </div>
  );
}

export default function ReviewsPage() {
  const [filter, setFilter] = useState<'todos' | 'trabajadores' | 'clientes'>('todos');

  const filtered = reviews.filter(r => {
    if (filter === 'trabajadores') return r.type === 'cliente_a_trabajador';
    if (filter === 'clientes') return r.type === 'trabajador_a_cliente';
    return true;
  });

  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700">
        <div className="container max-w-7xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-4">Calificaciones y Rese\u00f1as</h1>
          <p className="text-slate-400 text-lg mb-8">Sistema bidireccional: clientes califican trabajadores y trabajadores califican clientes.</p>
          <div className="flex flex-wrap gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-orange-400">{avgRating}</div>
              <div className="flex justify-center my-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#F97316" className="text-orange-400" aria-hidden="true" />)}
              </div>
              <div className="text-slate-400 text-sm">{reviews.length} rese\u00f1as</div>
            </div>
            <div className="space-y-2 flex-1 max-w-xs">
              {[5,4,3,2,1].map(stars => {
                const count = reviews.filter(r => Math.round(r.rating) === stars).length;
                const percent = (count / reviews.length) * 100;
                return (
                  <div key={stars} className="flex items-center gap-2 text-sm">
                    <span className="w-4 text-slate-400">{stars}</span>
                    <Star size={12} fill="#F97316" className="text-orange-400" aria-hidden="true" />
                    <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-400 rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                    <span className="text-slate-500 w-4">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="border-b border-slate-800">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="flex" role="tablist">
            {[['todos', 'Todas'], ['trabajadores', 'A Trabajadores'], ['clientes', 'A Clientes']].map(([val, label]) => (
              <button
                key={val}
                role="tab"
                aria-selected={filter === val}
                onClick={() => setFilter(val as typeof filter)}
                className={`px-6 py-4 text-sm font-semibold border-b-2 transition-colors ${
                  filter === val ? 'border-orange-500 text-orange-400' : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >{label}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8 space-y-6">
        {filtered.map((review) => (
          <div key={review.id} className="bg-slate-900 rounded-xl p-6 border border-slate-700">
            <div className="flex flex-wrap items-start gap-4 mb-4">
              <div className="flex items-center gap-3">
                <Image src={review.reviewerImg} alt={`Foto de ${review.reviewer}`} width={48} height={48} className="rounded-full object-cover" />
                <div>
                  <div className="font-semibold">{review.reviewer}</div>
                  <div className="text-slate-500 text-xs">Calific\u00f3 a</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Image src={review.reviewedImg} alt={`Foto de ${review.reviewed}`} width={24} height={24} className="rounded-full object-cover" />
                    <span className="text-sm font-semibold text-orange-400">{review.reviewed}</span>
                  </div>
                </div>
              </div>
              <div className="ml-auto text-right">
                <div className="flex items-center gap-1 justify-end mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} fill={i <= review.rating ? '#F97316' : 'none'} className={i <= review.rating ? 'text-orange-400' : 'text-slate-600'} aria-hidden="true" />)}
                  <span className="font-bold ml-1">{review.rating}.0</span>
                </div>
                <div className="text-slate-500 text-xs">{review.job} \u2022 {review.date}</div>
              </div>
            </div>

            <p className="text-slate-300 mb-4">\u201c{review.comment}\u201d</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 bg-slate-800/50 rounded-lg p-3">
              {review.type === 'cliente_a_trabajador' ? (
                <>
                  <StarRating value={review.punctuality} label="Puntualidad" />
                  <StarRating value={review.quality} label="Calidad" />
                  <StarRating value={review.communication} label="Comunicaci\u00f3n" />
                  <StarRating value={review.cleanliness} label="Limpieza" />
                </>
              ) : (
                <>
                  <StarRating value={(review as any).clarity} label="Claridad" />
                  <StarRating value={(review as any).payment} label="Pago oportuno" />
                  <StarRating value={(review as any).treatment} label="Trato" />
                </>
              )}
            </div>

            <div className="flex items-center justify-between">
              <button
                className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors"
                aria-label={`Marcar como \u00fatil la rese\u00f1a de ${review.reviewer}`}
              >
                <ThumbsUp size={14} aria-hidden="true" />
                \u00datil ({review.helpful})
              </button>
              <button
                className="flex items-center gap-2 text-slate-500 hover:text-red-400 text-sm transition-colors"
                aria-label={`Reportar rese\u00f1a de ${review.reviewer}`}
              >
                <Flag size={14} aria-hidden="true" />
                Reportar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
