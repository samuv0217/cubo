'use client';
import { useState } from 'react';
import Image from 'next/image';
import { FileText, CheckCircle, Clock, AlertCircle, DollarSign, ChevronDown, ChevronUp, Camera, Upload, Shield } from 'lucide-react';

const contracts = [
  {
    id: 'CON-001',
    title: 'Remodelaci\u00f3n Ba\u00f1o Principal',
    client: 'Juan P\u00e9rez',
    worker: 'Carlos Moreno',
    total: 1200000,
    status: 'en_progreso',
    startDate: '2026-05-20',
    endDate: '2026-06-05',
    milestones: [
      { id: 1, title: 'Demolici\u00f3n y preparaci\u00f3n', percent: 25, status: 'aprobado', amount: 300000, evidence: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80', evidenceAlt: 'Foto de demolici\u00f3n del ba\u00f1o' },
      { id: 2, title: 'Instalaci\u00f3n plomer\u00eda', percent: 35, status: 'aprobado', amount: 420000, evidence: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', evidenceAlt: 'Instalaci\u00f3n de tuber\u00edas nuevas' },
      { id: 3, title: 'Enchape y acabados', percent: 30, status: 'pendiente', amount: 360000, evidence: null, evidenceAlt: '' },
      { id: 4, title: 'Pintura y entrega', percent: 10, status: 'bloqueado', amount: 120000, evidence: null, evidenceAlt: '' },
    ],
  },
  {
    id: 'CON-002',
    title: 'Pintura Interior Apartamento',
    client: 'Mar\u00eda G\u00f3mez',
    worker: 'Pedro Castillo',
    total: 800000,
    status: 'completado',
    startDate: '2026-05-01',
    endDate: '2026-05-15',
    milestones: [
      { id: 1, title: 'Preparaci\u00f3n superficies', percent: 30, status: 'aprobado', amount: 240000, evidence: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80', evidenceAlt: 'Preparaci\u00f3n de paredes' },
      { id: 2, title: 'Primera mano', percent: 40, status: 'aprobado', amount: 320000, evidence: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80', evidenceAlt: 'Primera capa de pintura aplicada' },
      { id: 3, title: 'Segunda mano y detalles', percent: 30, status: 'aprobado', amount: 240000, evidence: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&q=80', evidenceAlt: 'Acabado final de pintura' },
    ],
  },
];

const statusConfig = {
  aprobado: { label: 'Aprobado', color: 'text-green-400', bg: 'bg-green-900/30', icon: CheckCircle },
  pendiente: { label: 'Pendiente revisi\u00f3n', color: 'text-yellow-400', bg: 'bg-yellow-900/30', icon: Clock },
  bloqueado: { label: 'Bloqueado', color: 'text-slate-400', bg: 'bg-slate-800', icon: AlertCircle },
  en_progreso: { label: 'En progreso', color: 'text-blue-400', bg: 'bg-blue-900/30', icon: Clock },
  completado: { label: 'Completado', color: 'text-green-400', bg: 'bg-green-900/30', icon: CheckCircle },
};

export default function ContractsPage() {
  const [expandedContract, setExpandedContract] = useState<string | null>('CON-001');

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700">
        <div className="container max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="text-orange-400" size={32} aria-hidden="true" />
            <span className="bg-orange-500/20 text-orange-400 text-sm font-semibold px-3 py-1 rounded-full">Contratos y Pagos</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Mis Contratos</h1>
          <p className="text-slate-400 text-lg">Gestiona tus contratos activos, aprueba hitos y realiza seguimiento de pagos en escrow.</p>
          <div className="mt-6 flex items-center gap-2 bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 w-fit">
            <Shield size={18} className="text-orange-400" aria-hidden="true" />
            <span className="text-sm text-slate-300">Pagos protegidos en escrow. Se liberan solo cuando t\u00fa apruebas cada etapa.</span>
          </div>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 py-8 space-y-6">
        {contracts.map((contract) => {
          const contractStatus = statusConfig[contract.status as keyof typeof statusConfig];
          const approvedAmount = contract.milestones
            .filter(m => m.status === 'aprobado')
            .reduce((sum, m) => sum + m.amount, 0);
          const progressPercent = contract.milestones
            .filter(m => m.status === 'aprobado')
            .reduce((sum, m) => sum + m.percent, 0);

          return (
            <div key={contract.id} className="bg-slate-900 rounded-xl border border-slate-700">
              <button
                onClick={() => setExpandedContract(expandedContract === contract.id ? null : contract.id)}
                className="w-full flex items-center justify-between p-6 text-left"
                aria-expanded={expandedContract === contract.id}
                aria-controls={`contract-details-${contract.id}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-slate-500 text-sm">{contract.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${contractStatus.bg} ${contractStatus.color} font-semibold`}>
                      {contractStatus.label}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{contract.title}</h3>
                  <p className="text-slate-400 text-sm">Cliente: {contract.client} \u2022 Trabajador: {contract.worker}</p>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-slate-400">Progreso general</span>
                      <span className="font-semibold">{progressPercent}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden" role="progressbar" aria-valuenow={progressPercent} aria-valuemin={0} aria-valuemax={100}>
                      <div className="h-full bg-orange-500 rounded-full" style={{ width: `${progressPercent}%` }} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 ml-6">
                  <div className="text-right">
                    <div className="text-2xl font-bold text-orange-400">${approvedAmount.toLocaleString('es-CO')}</div>
                    <div className="text-sm text-slate-500">de ${contract.total.toLocaleString('es-CO')} COP</div>
                  </div>
                  {expandedContract === contract.id ? <ChevronUp size={20} className="text-slate-400" aria-hidden="true" /> : <ChevronDown size={20} className="text-slate-400" aria-hidden="true" />}
                </div>
              </button>

              {expandedContract === contract.id && (
                <div id={`contract-details-${contract.id}`} className="border-t border-slate-700">
                  <div className="p-6 space-y-4">
                    <h4 className="font-semibold text-lg mb-4">Hitos del Proyecto</h4>
                    {contract.milestones.map((milestone) => {
                      const mStatus = statusConfig[milestone.status as keyof typeof statusConfig];
                      const MIcon = mStatus.icon;
                      return (
                        <div key={milestone.id} className={`rounded-xl p-4 border ${milestone.status === 'aprobado' ? 'border-green-700/50' : milestone.status === 'pendiente' ? 'border-yellow-700/50' : 'border-slate-700'} ${mStatus.bg}`}>
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <MIcon size={18} className={mStatus.color} aria-hidden="true" />
                              <div>
                                <div className="font-semibold">{milestone.title}</div>
                                <div className="text-slate-400 text-sm">{milestone.percent}% del proyecto</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-orange-400">${milestone.amount.toLocaleString('es-CO')}</div>
                              <div className={`text-xs font-semibold ${mStatus.color}`}>{mStatus.label}</div>
                            </div>
                          </div>
                          {milestone.evidence && (
                            <div className="mt-3">
                              <p className="text-sm text-slate-400 mb-2 flex items-center gap-1">
                                <Camera size={14} aria-hidden="true" /> Evidencia fotogr\u00e1fica
                              </p>
                              <div className="relative h-32 w-full rounded-lg overflow-hidden">
                                <Image src={milestone.evidence} alt={milestone.evidenceAlt} fill className="object-cover" />
                              </div>
                            </div>
                          )}
                          {milestone.status === 'pendiente' && (
                            <div className="mt-3 flex gap-3">
                              <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm font-semibold transition-colors" aria-label={`Aprobar hito: ${milestone.title}`}>
                                \u2713 Aprobar etapa
                              </button>
                              <button className="flex-1 border border-red-600 text-red-400 hover:bg-red-900/30 py-2 rounded-lg text-sm font-semibold transition-colors" aria-label={`Solicitar correcciones para hito: ${milestone.title}`}>
                                Solicitar correcciones
                              </button>
                            </div>
                          )}
                          {milestone.status === 'bloqueado' && (
                            <p className="text-slate-500 text-xs mt-2">Este hito se desbloquea cuando se apruebe el anterior</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
