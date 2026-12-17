import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { api } from '../services/api';
import { toast } from 'react-hot-toast';

interface AuthContextData {
  signed: boolean;
  token: string | null;
  role: string | null;
  nome: string | null;
  signIn: (login: string, senha: string) => Promise<boolean>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [nome, setNome] = useState<string | null>(null);

  // Quando o sistema abre, verifica se já tem crachá salvo no navegador
  useEffect(() => {
    const storagedToken = localStorage.getItem('@SeplagFerias:token');
    const storagedRole = localStorage.getItem('@SeplagFerias:role');
    const storagedNome = localStorage.getItem('@SeplagFerias:nome');

    if (storagedToken) {
      setToken(storagedToken);
      setRole(storagedRole);
      setNome(storagedNome);
    }
  }, []);

  async function signIn(login: string, senha: string) {
    try {
      // Chama a nossa rota liberada no Spring Boot
      const response = await api.post('/auth/login', { login, senha });
      
      const { token, role, nome } = response.data;

      // Salva no cofre do navegador
      localStorage.setItem('@SeplagFerias:token', token);
      localStorage.setItem('@SeplagFerias:role', role);
      localStorage.setItem('@SeplagFerias:nome', nome);

      setToken(token);
      setRole(role);
      setNome(nome);

      return true;
    } catch (error: any) {
      toast.error('Matrícula ou senha incorretos.');
      return false;
    }
  }

  function signOut() {
    localStorage.removeItem('@SeplagFerias:token');
    localStorage.removeItem('@SeplagFerias:role');
    localStorage.removeItem('@SeplagFerias:nome');
    setToken(null);
    setRole(null);
    setNome(null);
  }

  return (
    <AuthContext.Provider value={{ signed: !!token, token, role, nome, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook customizado para facilitar o uso nas telas
export function useAuth() {
  return useContext(AuthContext);
}