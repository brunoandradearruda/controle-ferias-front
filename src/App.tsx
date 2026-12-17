import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast'; 
import { api } from './services/api';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './components/Login';
import { TabelaFerias } from './components/TabelaFerias';
import { FormularioFerias } from './components/FormularioFerias';
import { FormularioServidor } from './components/FormularioServidor';
import { QuadroLotacao } from './components/QuadroLotacao';
import { PainelRiscoFerias } from './components/PainelRiscoFerias'; 
import { DashboardHome } from './components/DashboardHome'; 
import { 
  LayoutDashboard, 
  CalendarDays, 
  FilePlus, 
  UserPlus, 
  Building2, 
  LogOut,
  ShieldAlert,
  PieChart,
  ChevronLeft,
  ChevronRight,
  UserCircle
} from 'lucide-react';

// =====================================================================
// COMPONENTE INTERNO (Onde a lógica de trava acontece)
// =====================================================================
function AppContent() {
  const { signed, nome, role, signOut } = useAuth();
  
  // 👉 PROMESSA CUMPRIDA: O sistema agora abre direto no Painel!
  const [telaAtiva, setTelaAtiva] = useState('painel');
  const [sidebarExpandida, setSidebarExpandida] = useState(true);
  const [totalPendentes, setTotalPendentes] = useState(0);

  // Busca as pendências apenas se o usuário estiver logado
  useEffect(() => {
    if (signed) {
      api.get('/solicitacoes')
        .then(response => {
          const pendentes = response.data.filter((req: any) => req.status === 'PENDENTE').length;
          setTotalPendentes(pendentes);
        })
        .catch(() => console.error("Erro ao buscar contador de pendências."));
    }
  }, [signed, telaAtiva]); // Atualiza sempre que mudar de tela

  // 👉 A PORTA TRANCA AQUI: Se não tem crachá, joga pra tela de Login
  if (!signed) {
    return (
      <>
        <Toaster position="top-right" />
        <Login />
      </>
    );
  }

  const renderizarTela = () => {
    switch (telaAtiva) {
      case 'inicio': return <DashboardHome />;
      case 'painel': return <TabelaFerias />;
      case 'painel_risco': return <PainelRiscoFerias />;
      case 'solicitar_ferias': return <FormularioFerias />;
      case 'cadastrar_servidor': return <FormularioServidor />;
      case 'lotacao': return <QuadroLotacao />;
      default: return <TabelaFerias />;
    }
  };

  const renderizarMenuItem = (id: string, Icone: any, texto: string, extraClasses: string = "") => {
    const isAtivo = telaAtiva === id;
    return (
      <button
        type="button"
        onClick={() => setTelaAtiva(id)}
        title={!sidebarExpandida ? texto : ""}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group
          ${sidebarExpandida ? 'justify-start' : 'justify-center'}
          ${isAtivo 
            ? 'bg-blue-50 text-blue-700 shadow-sm font-bold' 
            : 'text-slate-500 hover:bg-slate-100 hover:text-blue-700 font-medium'
          } ${extraClasses}`}
      >
        <Icone 
          size={20} 
          className={`shrink-0 transition-colors duration-200 
            ${isAtivo ? 'text-blue-700' : 'text-slate-400 group-hover:text-blue-600'}`} 
        />
        {sidebarExpandida && (
          <span className="truncate whitespace-nowrap">{texto}</span>
        )}
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans text-slate-800">
      
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { fontWeight: 'bold', borderRadius: '12px' },
          success: { style: { background: '#ecfdf5', color: '#047857', border: '1px solid #10b981' } },
          error: { style: { background: '#fef2f2', color: '#b91c1c', border: '1px solid #ef4444' } },
        }}
      />

      {/* ================= BARRA LATERAL (SIDEBAR) ================= */}
      <aside 
        className={`bg-white border-r border-slate-200 flex flex-col z-20 transition-all duration-300 ease-in-out hidden md:flex relative shrink-0
          ${sidebarExpandida ? 'w-64' : 'w-20'} 
        `}
      >
        <button 
          type="button"
          onClick={() => setSidebarExpandida(prev => !prev)}
          className="absolute -right-3 top-7 bg-white border border-slate-200 shadow-sm p-1 rounded-full text-slate-400 hover:text-blue-700 hover:border-blue-300 transition-all z-50 cursor-pointer"
        >
          {sidebarExpandida ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>

        <div className="h-24 flex items-center justify-center border-b border-slate-100 shrink-0 p-4 transition-all duration-300">
          {sidebarExpandida ? (
            <div className="flex flex-col items-center animate-in fade-in duration-500 w-full">
              <img 
                src="/logo-pb.png" 
                alt="Governo da Paraíba" 
                className="w-full max-w-[150px] object-contain mb-2" 
              />
              <h1 className="text-[10px] uppercase font-bold text-slate-400 tracking-[0.2em] text-center">
                SEPLAG • Férias
              </h1>
            </div>
          ) : (
            <div className="bg-blue-700 p-2.5 rounded-xl shadow-sm shadow-blue-900/20 flex items-center justify-center">
              <LayoutDashboard className="text-white" size={22} />
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-hide">
          
          {/* 👉 NOVA SEÇÃO: CENTRAL DE COMANDO */}
          <div>
            {sidebarExpandida && <p className="px-3 text-[11px] font-bold text-slate-400 mb-3 uppercase tracking-wider">Central de Comando</p>}
            <button
              type="button"
              onClick={() => setTelaAtiva('painel')}
              title={!sidebarExpandida ? "Painel de Férias" : ""}
              className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all duration-300 group
                ${telaAtiva === 'painel'
                  ? 'bg-[#005aa9] text-white shadow-md font-bold'
                  : 'bg-[#005aa9]/10 text-[#005aa9] hover:bg-[#005aa9]/20 font-bold border border-[#005aa9]/20'
                }`}
            >
              <div className={`flex items-center gap-3 ${sidebarExpandida ? 'justify-start' : 'justify-center w-full'}`}>
                <CalendarDays size={20} className="shrink-0" />
                {sidebarExpandida && <span className="truncate whitespace-nowrap">Painel de Férias</span>}
              </div>
              
              {/* Notificação Vermelha Pulsante */}
              {totalPendentes > 0 && sidebarExpandida && (
                <span className="flex items-center justify-center bg-amber-500 text-white text-[11px] font-black w-6 h-6 rounded-full shadow-sm animate-pulse ring-4 ring-amber-500/20 shrink-0">
                  {totalPendentes}
                </span>
              )}
              {totalPendentes > 0 && !sidebarExpandida && (
                <span className="absolute top-3 right-3 flex items-center justify-center bg-amber-500 w-3 h-3 rounded-full animate-pulse ring-2 ring-amber-500/20"></span>
              )}
            </button>
          </div>

          <div>
            {sidebarExpandida && <p className="px-3 text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-wider">Gerencial</p>}
            <div className="space-y-1">
              {renderizarMenuItem('inicio', PieChart, 'Visão Executiva')}
              {renderizarMenuItem('lotacao', Building2, 'Quadro de Lotação')}
            </div>
          </div>

          <div>
            {sidebarExpandida && <p className="px-3 text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-wider">Auditoria</p>}
            <div className="space-y-1">
              {renderizarMenuItem('painel_risco', ShieldAlert, 'Risco Estatutário', telaAtiva !== 'painel_risco' ? 'hover:bg-red-50 hover:text-red-700' : 'bg-red-50 text-red-700')}
            </div>
          </div>

          {/* SÓ MOSTRA LANÇAMENTOS SE FOR ADMIN OU CHEFIA */}
          {(role === 'ADMIN' || role === 'CHEFIA') && (
            <div>
              {sidebarExpandida && <p className="px-3 text-[11px] font-bold text-slate-400 mb-2 uppercase tracking-wider">Lançamentos</p>}
              <div className="space-y-1">
                {renderizarMenuItem('solicitar_ferias', FilePlus, 'Agendar Férias')}
                
                {/* Só Admin pode cadastrar novos servidores globais */}
                {role === 'ADMIN' && renderizarMenuItem('cadastrar_servidor', UserPlus, 'Novo Servidor')}
              </div>
            </div>
          )}

        </nav>

        <div className="p-4 border-t border-slate-100 shrink-0">
          <button 
            type="button" 
            onClick={signOut} // 👉 FUNÇÃO DE SAÍDA REAL
            className={`w-full flex items-center gap-3 p-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors font-medium text-sm group ${sidebarExpandida ? 'justify-start' : 'justify-center'}`}
          >
            <LogOut size={20} className="group-hover:text-red-500 transition-colors shrink-0" />
            {sidebarExpandida && <span className="truncate">Encerrar Sessão</span>}
          </button>
        </div>
      </aside>

      {/* ================= ÁREA DE CONTEÚDO (DIREITA) ================= */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative bg-slate-50/50">
        
        <header className="bg-white/80 backdrop-blur-md h-20 border-b border-slate-200 flex items-center justify-between px-8 shrink-0 z-10 sticky top-0">
          
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">
              {telaAtiva === 'inicio' && 'Visão Executiva'}
              {telaAtiva === 'painel' && 'Painel de Férias'}
              {telaAtiva === 'painel_risco' && 'Auditoria de Risco (Art. 79)'}
              {telaAtiva === 'solicitar_ferias' && 'Agendamento de Férias'}
              {telaAtiva === 'cadastrar_servidor' && 'Cadastro de Servidor'}
              {telaAtiva === 'lotacao' && 'Quadro de Lotação'}
            </h2>
            <p className="text-sm font-medium text-slate-500 mt-0.5">
              {telaAtiva === 'inicio' && 'Métricas e acompanhamento geral do efetivo.'}
              {telaAtiva === 'painel' && 'Consulte as solicitações e histórico da folha.'}
              {telaAtiva === 'solicitar_ferias' && 'Preencha os dados para uma nova concessão.'}
              {telaAtiva === 'painel_risco' && 'Atenção aos prazos fatais iminentes.'}
              {telaAtiva === 'cadastrar_servidor' && 'Registre um novo servidor no sistema.'}
              {telaAtiva === 'lotacao' && 'Gestão de lotação por secretaria.'}
            </p>
          </div>
          
          {/* 👉 NOME DINÂMICO BASEADO NO LOGIN */}
          <div className="flex items-center gap-3 bg-white border border-slate-200 shadow-sm py-1.5 px-3 rounded-full cursor-pointer hover:shadow-md transition-all">
            <div className="bg-blue-50 p-1.5 rounded-full text-blue-700">
              <UserCircle size={22} />
            </div>
            <div className="hidden sm:flex flex-col pr-2">
              <span className="text-sm font-bold text-slate-700 leading-none mb-0.5">{nome || 'Servidor'}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{role || 'SEPLAG'}</span>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-screen-2xl mx-auto animate-in fade-in duration-500">
            {renderizarTela()}
          </div>
        </div>

      </main>
    </div>
  );
}

// =====================================================================
// COMPONENTE PRINCIPAL (Injeta o provedor de autenticação)
// =====================================================================
export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}