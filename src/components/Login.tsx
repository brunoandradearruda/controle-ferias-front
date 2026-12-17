import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';

// Reutilizamos a sua máscara de matrícula para facilitar o login!
const mascaraMatricula = (valor: string) => {
  if (!valor) return '';
  let v = valor.replace(/\D/g, '').substring(0, 7);
  v = v.replace(/(\d{3})(\d)/, '$1.$2');       
  v = v.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2-$3'); 
  return v;
};

export function Login() {
  const { signIn } = useAuth();
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (matricula.length < 9 || senha.length < 4) {
      toast.error('Preencha os dados corretamente.');
      return;
    }

    setLoading(true);
    const success = await signIn(matricula, senha);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative overflow-hidden">
      
      {/* Background Decorativo no padrão institucional */}
      <div className="absolute top-0 left-0 w-full h-96 bg-[#005aa9] transform -skew-y-6 origin-top-left -mt-20 z-0"></div>

      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 border border-slate-100">
        
        <div className="text-center mb-10">
          <div className="bg-[#005aa9]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-sm">
            <ShieldCheck size={40} className="text-[#005aa9]" />
          </div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">Governo da Paraíba</h1>
          <p className="text-sm font-medium text-slate-500 mt-1">Sistema de Controle de Férias • SEPLAG</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Matrícula</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <User size={18} className="text-slate-400" />
              </div>
              <input 
                type="text" 
                placeholder="000.000-0"
                value={matricula}
                onChange={(e) => setMatricula(mascaraMatricula(e.target.value))}
                className="w-full pl-10 border border-slate-300 rounded-xl py-3 px-3 focus:ring-4 focus:ring-[#005aa9]/20 focus:border-[#005aa9] bg-slate-50 outline-none transition-all text-slate-800 font-bold"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Senha de Acesso</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock size={18} className="text-slate-400" />
              </div>
              <input 
                type="password" 
                placeholder="••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full pl-10 border border-slate-300 rounded-xl py-3 px-3 focus:ring-4 focus:ring-[#005aa9]/20 focus:border-[#005aa9] bg-slate-50 outline-none transition-all text-slate-800 font-bold"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full text-white font-black py-3.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 outline-none focus:ring-4 bg-[#005aa9] hover:bg-[#004785] focus:ring-[#005aa9]/30 mt-8 disabled:opacity-70 disabled:cursor-wait"
          >
            {loading ? 'Autenticando...' : 'Acessar Plataforma'}
            {!loading && <ArrowRight size={18} />}
          </button>
          
        </form>

        <div className="mt-8 text-center text-xs font-medium text-slate-400">
          Acesso restrito a servidores autorizados da administração estadual.
        </div>
      </div>
    </div>
  );
}