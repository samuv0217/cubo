"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function RegisterPage() {
  const [form, setForm] = useState({name:'',email:'',phone:'',role:'client',password:''});
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(form.email, form.password, form.role as any);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-900 border-slate-700">
        <CardHeader className="text-center">
          <div className="text-3xl font-bold text-orange-500 mb-2">Cubo</div>
          <CardTitle className="text-white">Crear Cuenta</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input placeholder="Nombre completo" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="bg-slate-800 border-slate-600 text-white" required />
            <Input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="bg-slate-800 border-slate-600 text-white" required />
            <Input placeholder="Celular" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="bg-slate-800 border-slate-600 text-white" />
            <Select value={form.role} onValueChange={v=>setForm({...form,role:v})}>
              <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                <SelectValue placeholder="Tipo de usuario" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="client">Cliente - Necesito contratar</SelectItem>
                <SelectItem value="worker">Trabajador - Ofrezco servicios</SelectItem>
                <SelectItem value="company">Empresa - Constructora/Deposito</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Contrasena" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="bg-slate-800 border-slate-600 text-white" required />
            <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600">Crear Cuenta</Button>
            <p className="text-center text-slate-400 text-sm">Ya tienes cuenta? <Link href="/login" className="text-orange-500 hover:underline">Inicia sesion</Link></p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
