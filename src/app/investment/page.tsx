"use client"

import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Maximize, TrendingUp, Info, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { analyzeInvestment } from "@/ai/flows/investment-analysis-flow";
import { toast } from "@/hooks/use-toast";

const lots = [
  { 
    id: 1, 
    title: "Lote Urbano Chapinero Alto", 
    area: "450 m2", 
    price: "$1.200 M", 
    location: "Bogotá, Chapinero", 
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80",
    potencial: "Residencial VIS/VIP",
    rentabilidad: "14-16% E.A."
  },
  { 
    id: 2, 
    title: "Terreno Comercial Suba", 
    area: "1.200 m2", 
    price: "$4.500 M", 
    location: "Bogotá, Suba", 
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&q=80",
    potencial: "Locales / Oficinas",
    rentabilidad: "12% E.A."
  }
];

export default function InvestmentPage() {
  const [loading, setLoading] = useState<number | null>(null);
  const [analysis, setAnalysis] = useState<Record<number, any>>({});

  const handleAnalyze = async (lot: typeof lots[0]) => {
    setLoading(lot.id);
    try {
      const result = await analyzeInvestment({
        lotTitle: lot.title,
        location: lot.location,
        area: lot.area,
        price: lot.price,
        potential: lot.potencial
      });
      setAnalysis(prev => ({ ...prev, [lot.id]: result }));
    } catch (error) {
      toast({
        title: "Error en el análisis",
        description: "No pudimos conectar con Gemini. Intenta de nuevo.",
        variant: "destructive"
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Inversión Inmobiliaria</h1>
          <p className="text-sm text-muted-foreground">Conectamos propietarios de terrenos con inversionistas y constructoras.</p>
        </header>

        <section className="bg-primary/5 rounded-2xl p-6 border border-primary/10 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-xl text-primary">
              <Sparkles className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold">Análisis Inteligente</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Nuestro modelo Gemini analiza tendencias del mercado local, normativas de construcción (POT) y demanda para darte una ventaja competitiva.
          </p>
        </section>

        <div className="grid gap-6">
          {lots.map((lot) => (
            <Card key={lot.id} className="overflow-hidden shadow-sm hover:shadow-md transition-all border-border bg-card">
              <div className="relative h-48 md:h-64">
                <img src={lot.image} alt={lot.title} className="w-full h-full object-cover" data-ai-hint="construction land" />
                <Badge className="absolute top-4 right-4 bg-white/90 text-primary border-none shadow-md px-4 py-1">
                  {lot.potencial}
                </Badge>
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl font-bold">{lot.title}</CardTitle>
                  <span className="text-lg font-bold text-primary">{lot.price}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {lot.location}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-border/50">
                  <div className="flex items-center gap-2">
                    <Maximize className="h-4 w-4 text-muted-foreground" />
                    <div className="text-xs">
                      <p className="text-muted-foreground">Área Total</p>
                      <p className="font-bold">{lot.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <div className="text-xs">
                      <p className="text-muted-foreground">Retorno Estimado</p>
                      <p className="font-bold text-emerald-600">{lot.rentabilidad}</p>
                    </div>
                  </div>
                </div>

                {analysis[lot.id] && (
                  <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 space-y-2 animate-in fade-in slide-in-from-top-4">
                    <div className="flex items-center gap-2 text-primary font-bold text-sm">
                      <Sparkles className="h-4 w-4" />
                      Análisis IA Cubo
                    </div>
                    <p className="text-xs leading-relaxed">{analysis[lot.id].analysis}</p>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-[10px]">Riesgo: {analysis[lot.id].riskLevel}</Badge>
                      <Badge variant="outline" className="text-[10px]">ROI 5A: {analysis[lot.id].projectedROI}</Badge>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="pt-4 flex gap-2">
                <Button 
                  className="flex-1 font-bold" 
                  onClick={() => handleAnalyze(lot)}
                  disabled={loading === lot.id}
                >
                  {loading === lot.id ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analizando...
                    </>
                  ) : (
                    analysis[lot.id] ? "Actualizar Análisis" : "Generar Análisis IA"
                  )}
                </Button>
                <Button variant="outline" size="icon" className="rounded-lg">
                  <Info className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
