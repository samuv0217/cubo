"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (role: 'worker'|'client'|'company'|'admin') => {
    login(email || role+'@cubo.co', password || '123456', role);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-slate-900 border-slate-700">
        <CardHeader className="text-center">
          <div className="text-3xl font-bold text-orange-500 mb-2">Cubo</div>
          <CardTitle className="text-white">Iniciar Sesion</CardTitle>
          <CardDescription className="text-slate-400">Accede a tu cuenta de Cubo</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} className="bg-slate-800 border-slate-600 text-white" />
          <Input placeholder="Contrasena" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="bg-slate-800 border-slate-600 text-white" />
          <p className="text-slate-400 text-sm text-center">Acceso rapido (demo):</p>
          <div className="grid grid-cols-2 gap-2">
            <Button onClick={()=>handleLogin('client')} className="bg-orange-500 hover:bg-orange-600">Soy Cliente</Button>
            <Button onClick={()=>handleLogin('worker')} variant="outline" className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white">Soy Trabajador</Button>
            <Button onClick={()=>handleLogin('company')} variant="outline" className="border-slate-500 text-slate-300">Soy Empresa</Button>
            <Button onClick={()=>handleLogin('admin')} variant="outline" className="border-slate-500 text-slate-300">Admin</Button>
          </div>
          <p className="text-center text-slate-400 text-sm">No tienes cuenta? <Link href="/register" className="text-orange-500 hover:underline">Registrate</Link></p>
        </CardContent>
      </Card>
    </div>
  );
}
