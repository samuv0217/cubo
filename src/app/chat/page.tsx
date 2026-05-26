"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Send, Phone, Video, MoreVertical, ArrowLeft, CheckCheck, Clock, Image as ImgIcon, Paperclip, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const contacts = [
  { id: 1, name: "Carlos Rodríguez", role: "Maestro de Obra", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=face", online: true, lastMsg: "Puedo empezar el lunes", time: "09:30", unread: 2, job: "Remodelación cocina" },
  { id: 2, name: "María López", role: "Cliente", img: "https://images.unsplash.com/photo-1494790108755-2616b612e7a7?w=48&h=48&fit=crop&crop=face", online: false, lastMsg: "¿Cuánto cobras por m²?", time: "Ayer", unread: 0, job: "Pintura sala" },
  { id: 3, name: "Pedro Gómez", role: "Plomero", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face", online: true, lastMsg: "Adjunto foto del avance", time: "Ayer", unread: 1, job: "Instalación tuberías" },
  { id: 4, name: "Constructora Bolívar", role: "Empresa", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=48&h=48&fit=crop", online: false, lastMsg: "Revisemos el contrato", time: "Lun", unread: 0, job: "Obra nueva" },
];

const initialMessages: Record<number, {id:number;text:string;from:string;time:string;read:boolean}[]> = {
  1: [
    { id: 1, text: "Hola Carlos, vi tu perfil y me interesa tu trabajo. ¿Estás disponible esta semana?", from: "me", time: "09:00", read: true },
    { id: 2, text: "¡Hola! Sí, tengo disponibilidad. ¿De qué se trata el trabajo?", from: "them", time: "09:05", read: true },
    { id: 3, text: "Necesito remodelar la cocina de mi apartamento. Cambio de azulejos, mesón y pintura.", from: "me", time: "09:10", read: true },
    { id: 4, text: "Perfecto, eso lo manejo bien. ¿Tienes fotos del espacio?", from: "them", time: "09:15", read: true },
    { id: 5, text: "Sí, te las envío ahora.", from: "me", time: "09:20", read: true },
    { id: 6, text: "Puedo empezar el lunes, mi tarifa es $120.000/día. ¿Te parece bien?", from: "them", time: "09:30", read: false },
  ],
  2: [
    { id: 1, text: "Buenos días, quería consultar precios para pintar la sala.", from: "them", time: "Ayer 14:00", read: true },
    { id: 2, text: "Claro, ¿cuántos metros cuadrados aproximadamente?", from: "me", time: "Ayer 14:05", read: true },
    { id: 3, text: "¿Cuánto cobras por m²?", from: "them", time: "Ayer 14:10", read: true },
  ],
  3: [
    { id: 1, text: "Pedro, ¿cómo va la instalación?", from: "me", time: "Ayer 10:00", read: true },
    { id: 2, text: "Todo va bien, adjunto foto del avance", from: "them", time: "Ayer 10:30", read: false },
  ],
  4: [
    { id: 1, text: "Buenas tardes. Revisemos el contrato antes de proceder.", from: "them", time: "Lun 16:00", read: true },
    { id: 2, text: "De acuerdo, lo reviso y te comento.", from: "me", time: "Lun 16:30", read: true },
  ],
};

export default function ChatPage() {
  const [selected, setSelected] = useState(1);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [search, setSearch] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const contact = contacts.find(c => c.id === selected)!;
  const msgs = messages[selected] || [];
  const filtered = contacts.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [selected, messages]);

  const send = () => {
    if (!input.trim()) return;
    const newMsg = { id: Date.now(), text: input.trim(), from: "me", time: new Date().toLocaleTimeString("es-CO", {hour:"2-digit",minute:"2-digit"}), read: false };
    setMessages(prev => ({ ...prev, [selected]: [...(prev[selected]||[]), newMsg] }));
    setInput("");
  };

  const handleKey = (e: React.KeyboardEvent) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } };

  return (
    <div className="h-screen bg-slate-950 text-white flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur px-4 py-3 flex items-center justify-between shrink-0">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white text-sm">C</div>
          <span className="font-bold">Cubo</span>
        </Link>
        <span className="text-slate-400 text-sm">Mensajes</span>
        <Link href="/dashboard"><Button variant="ghost" className="text-slate-400 text-sm">Mi Panel</Button></Link>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">
          <div className="p-3 border-b border-slate-800">
            <Input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar conversación..." className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm" />
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map(c=>(
              <button key={c.id} onClick={()=>setSelected(c.id)} className={`w-full p-3 flex items-center gap-3 hover:bg-slate-800 transition-colors border-b border-slate-800 ${selected===c.id?"bg-slate-800":""}`}>
                <div className="relative shrink-0">
                  <img src={c.img} alt={c.name} className="w-10 h-10 rounded-full object-cover" />
                  {c.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900" />}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-medium text-sm truncate">{c.name}</span>
                    <span className="text-slate-500 text-xs shrink-0 ml-1">{c.time}</span>
                  </div>
                  <p className="text-slate-400 text-xs truncate">{c.lastMsg}</p>
                  <p className="text-orange-400 text-xs truncate">{c.job}</p>
                </div>
                {c.unread > 0 && <Badge className="bg-orange-500 text-white text-xs shrink-0">{c.unread}</Badge>}
              </button>
            ))}
          </div>
        </aside>

        <div className="flex-1 flex flex-col">
          <div className="border-b border-slate-800 bg-slate-900 px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img src={contact.img} alt={contact.name} className="w-9 h-9 rounded-full object-cover" />
                {contact.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-slate-900" />}
              </div>
              <div>
                <p className="font-medium text-sm">{contact.name}</p>
                <p className="text-slate-400 text-xs">{contact.online?"En línea":"Desconectado"} · {contact.role}</p>
              </div>
            </div>
            <div className="flex gap-1">
              <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white h-8 w-8 p-0"><Phone className="w-4 h-4" /></Button>
              <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white h-8 w-8 p-0"><Video className="w-4 h-4" /></Button>
              <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white h-8 w-8 p-0"><MoreVertical className="w-4 h-4" /></Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <div className="text-center mb-4">
              <Badge className="bg-slate-800 text-slate-400 border-slate-700 text-xs">{contact.job}</Badge>
            </div>
            {msgs.map(m=>(
              <div key={m.id} className={`flex ${m.from==="me"?"justify-end":"justify-start"}`}>
                {m.from==="them" && <img src={contact.img} alt="" className="w-7 h-7 rounded-full object-cover mr-2 self-end shrink-0" />}
                <div className={`max-w-xs md:max-w-md ${m.from==="me"?"bg-orange-500 text-white rounded-t-2xl rounded-bl-2xl":"bg-slate-800 text-white rounded-t-2xl rounded-br-2xl"} px-4 py-2`}>
                  <p className="text-sm">{m.text}</p>
                  <div className={`flex items-center gap-1 mt-1 ${m.from==="me"?"justify-end":""}`}>
                    <span className="text-xs opacity-60">{m.time}</span>
                    {m.from==="me" && (m.read ? <CheckCheck className="w-3 h-3 opacity-80" /> : <Clock className="w-3 h-3 opacity-60" />)}
                  </div>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="border-t border-slate-800 bg-slate-900 p-3 flex items-center gap-2 shrink-0">
            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white h-8 w-8 p-0 shrink-0"><Paperclip className="w-4 h-4" /></Button>
            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white h-8 w-8 p-0 shrink-0"><ImgIcon className="w-4 h-4" /></Button>
            <Input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={handleKey} placeholder="Escribe un mensaje..." className="flex-1 bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm" />
            <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white h-8 w-8 p-0 shrink-0"><Smile className="w-4 h-4" /></Button>
            <Button onClick={send} disabled={!input.trim()} className="bg-orange-500 hover:bg-orange-600 h-8 w-8 p-0 shrink-0"><Send className="w-4 h-4" /></Button>
          </div>
        </div>

        <div className="w-64 bg-slate-900 border-l border-slate-800 p-4 hidden lg:block">
          <h3 className="font-semibold mb-4 text-sm text-slate-300">Sobre el trabajo</h3>
          <div className="bg-slate-800 rounded-xl p-3 mb-4">
            <p className="text-xs text-slate-400 mb-1">Trabajo</p>
            <p className="text-sm font-medium">{contact.job}</p>
          </div>
          <div className="space-y-2">
            <Link href={"/workers/"+contact.id}><Button variant="outline" className="w-full border-slate-700 text-slate-300 text-xs justify-start">Ver perfil de {contact.name.split(" ")[0]}</Button></Link>
            <Link href="/jobs/new"><Button variant="outline" className="w-full border-slate-700 text-slate-300 text-xs justify-start">Ver trabajo</Button></Link>
            <Link href="/escrow"><Button className="w-full bg-orange-500 hover:bg-orange-600 text-xs">Pagar en Escrow</Button></Link>
          </div>
          <div className="mt-4 border-t border-slate-800 pt-4">
            <p className="text-xs text-slate-500 mb-2">Estado del trabajo</p>
            <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20 text-xs">En negociación</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
