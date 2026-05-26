"use client"

import DashboardLayout from "../../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { matchWorkers, MatchWorkersOutput } from "@/ai/flows/intelligent-worker-matching";
import { Loader2, Sparkles, CheckCircle2, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

export default function NewJobPage() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<MatchWorkersOutput | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "Bogota, Usaquén",
    budget: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await matchWorkers({
        jobTitle: formData.title,
        jobDescription: formData.description,
        jobCategory: formData.category,
        jobLocation: {
          latitude: 4.6097,
          longitude: -74.0817,
          address: formData.location
        },
        jobBudget: Number(formData.budget) || 0
      });
      setResults(result);
      toast({
        title: "¡Matching completado!",
        description: `Hemos encontrado ${result.recommendedWorkers.length} expertos para tu obra.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "No pudimos procesar tu solicitud ahora mismo.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">Publicar Nueva Obra</h1>
          <p className="text-muted-foreground">Describe tu proyecto y deja que nuestra IA encuentre al maestro ideal.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Detalles de la Obra</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título del Proyecto</Label>
                  <Input 
                    id="title" 
                    placeholder="Ej: Remodelación baño principal" 
                    required 
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría</Label>
                  <Select onValueChange={val => setFormData({...formData, category: val})} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una especialidad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plumbing">Plomería</SelectItem>
                      <SelectItem value="electrical">Electricidad</SelectItem>
                      <SelectItem value="painting">Pintura</SelectItem>
                      <SelectItem value="masonry">Albañilería / Obra Gris</SelectItem>
                      <SelectItem value="carpentry">Carpintería</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe los materiales, el estado actual y lo que esperas lograr..." 
                    className="min-h-[120px]"
                    required
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="budget">Presupuesto (COP)</Label>
                    <Input 
                      id="budget" 
                      type="number" 
                      placeholder="Ej: 1500000"
                      value={formData.budget}
                      onChange={e => setFormData({...formData, budget: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Ubicación</Label>
                    <Input 
                      id="location" 
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full font-bold h-12" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Publicar y Buscar Expertos
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Expertos Recomendados
            </h2>
            
            {!results && !loading && (
              <div className="p-8 border-2 border-dashed border-border rounded-3xl flex flex-col items-center text-center justify-center bg-muted/20 min-h-[400px]">
                <User className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">Completa el formulario para ver a los mejores maestros calificados según tu necesidad.</p>
              </div>
            )}

            {loading && (
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="h-24" />
                  </Card>
                ))}
              </div>
            )}

            {results && results.recommendedWorkers.map((worker) => (
              <Card key={worker.workerId} className="border-primary/20 bg-primary/5 hover:border-primary/40 transition-all">
                <CardContent className="p-4 flex gap-4 items-start">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold">{worker.name}</h3>
                      <Badge variant="secondary" className="bg-white/50">{worker.rating} ⭐</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {worker.specialties.map(s => <Badge key={s} variant="outline" className="text-[10px]">{s}</Badge>)}
                    </div>
                    <p className="text-xs text-muted-foreground pt-2 italic">"{worker.matchReason}"</p>
                    <Button variant="link" className="p-0 h-auto text-xs font-bold text-primary">Ver Portafolio Completo</Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            {results && results.recommendedWorkers.length === 0 && (
              <div className="p-8 text-center text-muted-foreground bg-muted/20 rounded-3xl">
                No encontramos maestros exactos para esta descripción. Intenta ampliar los detalles.
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
