"use client"

import DashboardLayout from "../dashboard/layout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingCart, Star, Plus, Minus } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useState } from "react";

const products = [
  { id: 1, name: "Cemento Argos Gris 50kg", price: "$32.500", rating: 4.9, store: "Depósito El Martillo", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&q=80", tag: "Best Seller" },
  { id: 2, name: "Ladrillo Tolete Común", price: "$1.200", rating: 4.5, store: "Ladrillera Santa Fe", image: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=300&q=80", tag: "Volumen" },
  { id: 3, name: "Pintura Terinsa Blanca 1 Gal", price: "$45.900", rating: 4.7, store: "Ferretería Central", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&q=80", tag: "Oferta" },
  { id: 4, name: "Varilla 1/2 Pulgada 6m", price: "$28.000", rating: 4.8, store: "Depósito El Martillo", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&q=80", tag: "Estructural" },
];

export default function MaterialsPage() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <header className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">Depósito Cubo</h1>
            <Button variant="outline" className="relative rounded-full">
              <ShoppingCart className="h-5 w-5 mr-2" />
              Canasta
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar materiales, herramientas..." className="pl-10 rounded-full bg-white shadow-sm" />
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
            {["Construcción", "Pintura", "Herramientas", "Eléctricos", "Pisos"].map(cat => (
              <Badge key={cat} variant="secondary" className="px-4 py-1.5 rounded-full cursor-pointer whitespace-nowrap">{cat}</Badge>
            ))}
          </div>
        </header>

        <section className="bg-primary/5 rounded-3xl p-6 border border-primary/10 flex flex-col md:flex-row items-center gap-6">
          <div className="space-y-2 flex-1">
            <Badge className="bg-accent text-white hover:bg-accent/90">Promo de la Semana</Badge>
            <h2 className="text-2xl font-bold">15% de Descuento en Pinturas</h2>
            <p className="text-sm text-muted-foreground">Válido en marcas seleccionadas y por compras superiores a $150.000.</p>
            <Button className="font-bold rounded-full">Comprar ahora</Button>
          </div>
          <div className="w-32 h-32 bg-white rounded-2xl shadow-xl flex items-center justify-center transform rotate-6 border border-primary/20">
            <img src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=150&q=80" alt="Promo" className="w-24 h-24 object-contain" />
          </div>
        </section>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden shadow-sm hover:shadow-lg transition-all border-border flex flex-col">
              <div className="relative aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <Badge className="absolute top-2 left-2 rounded-full bg-white/90 text-primary border-none shadow-sm">{product.tag}</Badge>
              </div>
              <CardHeader className="p-3 space-y-1">
                <CardTitle className="text-sm font-bold line-clamp-1">{product.name}</CardTitle>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{product.store}</span>
                  <div className="flex items-center text-[10px] text-primary font-bold">
                    <Star className="h-3 w-3 fill-primary mr-0.5" />
                    {product.rating}
                  </div>
                </div>
              </CardHeader>
              <CardFooter className="p-3 mt-auto flex flex-col gap-2">
                <div className="flex items-center justify-between w-full">
                  <span className="font-bold text-primary">{product.price}</span>
                </div>
                <Button 
                  onClick={() => setCartCount(c => c + 1)}
                  className="w-full h-8 text-xs font-bold rounded-full" 
                  size="sm"
                >
                  <Plus className="h-3 w-3 mr-1" />
                  Agregar
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}