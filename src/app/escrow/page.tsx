"use client";
import { useState } from "react";
import Link from "next/link";
import { Shield, CheckCircle, Clock, AlertTriangle, Upload, ChevronRight, DollarSign, Lock, Unlock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const milestones = [
  { id: 1, name: "Inicio y preparación", desc: "Compra de materiales, limpieza y preparación del área", amount: 250000, pct: 25, status: "approved", evidence: ["https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&h=150&fit=crop"] },
  { id: 2, name: "Demolición y estructura", desc: "Demolición de paredes y ajuste de estructura", amount: 350000, pct: 35, status: "approved", evidence: ["https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=200&h=150&fit=crop"] },
  { id: 3, name: "Instalaciones", desc: "Plomería y electricidad", amount: 250000, pct: 25, status: "in_progress", evidence: [] },
  { id: 4, name: "Acabados finales", desc: "Pintura, pisos y limpieza final", amount: 150000, pct: 15, status: "pending", evidence: [] },
];

const statusInfo: Record<string, {label:string;color:string;icon:any}> = {
  approved: { label: "Aprobado", color: "bg-green-500/10 text-green-400 border-green-500/20", icon: CheckCircle },
  in_progress: { label: "En progreso", color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20", icon: Clock },
  pending: { label: "Pendiente", color: "bg-slate-700 text-slate-400 border-slate-600", icon: Lock },
  disputed: { label: "En disputa", color: "bg-red-500/10 text-red-400 border-red-500/20", icon: AlertTriangle },
};

export default function EscrowPage() {
  const [mils, setMils] = useState(milestones);
  const [showApprove, setShowApprove] = useState<number|null>(null);
  const [showDispute, setShowDispute] = useState<number|null>(null);
  const totalAmount = mils.reduce((a, m) => a + m.amount, 0);
  const released = mils.filter(m => m.status === "approved").reduce((a, m) => a + m.amount, 0);
  const inEscrow = totalAmount - released;

  const approve = (id: number) => {
    setMils(prev => prev.map(m => m.id === id ? {...m, status: "approved"} : m));
    setShowApprove(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white">C</div>
            <span className="font-bold text-xl">Cubo</span>
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link href="/dashboard" className="text-slate-400 hover:text-white">Mi Panel</Link>
            <Link href="/chat" className="text-slate-400 hover:text-white">Mensajes</Link>
          </nav>
          <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">Sistema Escrow</Badge>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
          <Link href="/dashboard" className="hover:text-white">Panel</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">Escrow · Remodelación Cocina</span>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2"><DollarSign className="w-4 h-4 text-orange-400" /><span className="text-slate-400 text-sm">Total del contrato</span></div>
              <p className="text-2xl font-bold text-orange-400">${totalAmount.toLocaleString("es-CO")}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2"><Lock className="w-4 h-4 text-yellow-400" /><span className="text-slate-400 text-sm">En custodia (Escrow)</span></div>
              <p className="text-2xl font-bold text-yellow-400">${inEscrow.toLocaleString("es-CO")}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2"><Unlock className="w-4 h-4 text-green-400" /><span className="text-slate-400 text-sm">Liberado al trabajador</span></div>
              <p className="text-2xl font-bold text-green-400">${released.toLocaleString("es-CO")}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Hitos del Proyecto</h2>
              <Badge className="bg-slate-800 text-slate-300 border-slate-700">4 etapas</Badge>
            </div>
            <div className="space-y-4">
              {mils.map((m, idx) => {
                const info = statusInfo[m.status];
                const Icon = info.icon;
                return (
                  <Card key={m.id} className={`bg-slate-900 border-slate-800 ${m.status==="in_progress"?"border-yellow-500/30":m.status==="approved"?"border-green-500/30":""}`}>
                    <CardContent className="p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${m.status==="approved"?"bg-green-500/20 text-green-400":m.status==="in_progress"?"bg-yellow-500/20 text-yellow-400":"bg-slate-800 text-slate-500"}`}>{idx+1}</div>
                          <div>
                            <h3 className="font-semibold">{m.name}</h3>
                            <p className="text-slate-400 text-sm">{m.desc}</p>
                          </div>
                        </div>
                        <div className="text-right shrink-0 ml-4">
                          <p className="font-bold text-orange-400">${m.amount.toLocaleString("es-CO")}</p>
                          <p className="text-slate-500 text-xs">{m.pct}% del total</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge className={`text-xs ${info.color}`}><Icon className="w-3 h-3 mr-1" />{info.label}</Badge>
                        <div className="flex gap-2">
                          {m.status === "in_progress" && m.evidence.length > 0 && (
                            <>
                              <Button size="sm" variant="outline" className="border-slate-700 text-slate-300 text-xs" onClick={() => setShowDispute(m.id)}>Disputar</Button>
                              <Button size="sm" className="bg-green-500 hover:bg-green-600 text-xs" onClick={() => setShowApprove(m.id)}>Aprobar etapa</Button>
                            </>
                          )}
                          {m.status === "in_progress" && m.evidence.length === 0 && <Badge className="bg-slate-800 text-slate-500 border-slate-700 text-xs">Esperando evidencia</Badge>}
                        </div>
                      </div>
                      {m.evidence.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-slate-800">
                          <p className="text-xs text-slate-500 mb-2">Evidencia del avance:</p>
                          <div className="flex gap-2">
                            {m.evidence.map((e, i) => <img key={i} src={e} alt="Evidencia" className="w-20 h-14 rounded-lg object-cover border border-slate-700" />)}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader><CardTitle className="text-white text-base">Partes del contrato</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <img src="https://images.unsplash.com/photo-1494790108755-2616b612e7a7?w=36&h=36&fit=crop&crop=face" alt="" className="w-9 h-9 rounded-full" />
                  <div><p className="text-sm font-medium">María García</p><Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 text-xs">Cliente</Badge></div>
                </div>
                <div className="flex items-center gap-3">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=36&h=36&fit=crop&crop=face" alt="" className="w-9 h-9 rounded-full" />
                  <div><p className="text-sm font-medium">Carlos Rodríguez</p><Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20 text-xs">Maestro de Obra</Badge></div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader><CardTitle className="text-white text-base">Seguridad Escrow</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-400">
                <div className="flex items-start gap-2"><Shield className="w-4 h-4 text-green-400 mt-0.5 shrink-0" /><p>Tu dinero está protegido en custodia hasta aprobar cada etapa</p></div>
                <div className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-green-400 mt-0.5 shrink-0" /><p>El pago se libera solo cuando apruebas la evidencia fotográfica</p></div>
                <div className="flex items-start gap-2"><AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" /><p>Si hay disputa, Cubo actúa como mediador neutral</p></div>
              </CardContent>
            </Card>

            <div className="space-y-2">
              <Link href="/chat"><Button variant="outline" className="w-full border-slate-700 text-slate-300">Abrir Chat</Button></Link>
              <Button variant="outline" className="w-full border-red-500/30 text-red-400 hover:bg-red-500/10">Abrir Disputa</Button>
            </div>
          </div>
        </div>

        {showApprove && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <Card className="bg-slate-900 border-slate-800 max-w-md w-full">
              <CardContent className="p-6 text-center">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">¿Aprobar esta etapa?</h3>
                <p className="text-slate-400 mb-6">Al aprobar, se liberará el pago correspondiente al trabajador. Esta acción no se puede deshacer.</p>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 border-slate-700 text-slate-300" onClick={() => setShowApprove(null)}>Cancelar</Button>
                  <Button className="flex-1 bg-green-500 hover:bg-green-600" onClick={() => approve(showApprove!)}>Sí, aprobar y liberar pago</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
