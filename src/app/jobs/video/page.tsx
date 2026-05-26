"use client"

import DashboardLayout from "../../dashboard/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { generateProjectVideo } from "@/ai/flows/video-generation-flow";
import { Loader2, Video, Sparkles, Download, AlertTriangle, Play } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function ProjectVideoPage() {
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setVideoUrl(null);
    try {
      const result = await generateProjectVideo({ prompt });
      setVideoUrl(result.videoUrl);
      toast({
        title: "¡Video Generado!",
        description: "Tu clip cinematográfico está listo.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Error de generación",
        description: "Los modelos de video tienen límites estrictos. Intenta de nuevo en unos minutos.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-black tracking-tight">Videos de Obra con IA</h1>
          <p className="text-muted-foreground">Crea renders animados o videos de progreso cinematográficos en segundos.</p>
        </header>

        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-6">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">Configuración</CardTitle>
                <CardDescription>Describe la escena que quieres ver.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="prompt">Descripción Cinematográfica</Label>
                  <Textarea 
                    id="prompt" 
                    placeholder="Ej: Un primer plano de un maestro instalando azulejos modernos en un baño con luz natural filtrada..." 
                    className="min-h-[150px] bg-background/50"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                  />
                  <p className="text-[10px] text-muted-foreground italic">
                    Tip: Incluye detalles sobre la luz, los materiales y el ambiente.
                  </p>
                </div>
                <Button 
                  className="w-full font-bold h-12 shadow-lg shadow-primary/20" 
                  onClick={handleGenerate}
                  disabled={loading || !prompt}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generando (esto toma ~1 min)...
                    </>
                  ) : (
                    <>
                      <Video className="mr-2 h-4 w-4" />
                      Generar Video Veo
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <section className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex gap-3 items-start">
              <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
              <div className="space-y-1">
                <p className="text-xs font-bold text-amber-500 uppercase tracking-wider">Aviso de Capacidad</p>
                <p className="text-[10px] text-amber-200/70 leading-relaxed">
                  La generación de video es experimental y tiene límites de frecuencia. Si falla, por favor reintenta más tarde.
                </p>
              </div>
            </section>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="font-bold flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              Vista Previa
            </h2>
            
            <Card className="aspect-video relative overflow-hidden bg-slate-900 border-border flex items-center justify-center">
              {videoUrl ? (
                <video 
                  src={videoUrl} 
                  controls 
                  autoPlay 
                  loop 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-8">
                  {loading ? (
                    <div className="space-y-4">
                      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                      <p className="text-sm font-medium text-muted-foreground animate-pulse">
                        Esculpiendo los pixeles de tu obra...
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                        <Play className="h-8 w-8 text-muted-foreground/50" />
                      </div>
                      <p className="text-sm text-muted-foreground">Tu video aparecerá aquí.</p>
                    </div>
                  )}
                </div>
              )}
            </Card>

            {videoUrl && (
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 font-bold" onClick={() => window.open(videoUrl)}>
                  <Download className="mr-2 h-4 w-4" />
                  Descargar MP4
                </Button>
                <Button className="flex-1 font-bold">
                  Compartir en Avances
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
