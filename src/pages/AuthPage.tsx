import { useState } from 'react';
import { Award } from 'lucide-react';
import LoginForm from '../components/Auth/LoginForm';
import SignupForm from '../components/Auth/SignupForm';

export default function AuthPage({ initialMode = 'login' }: { initialMode?: 'login' | 'signup' }) {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <a href="/" className="absolute top-8 left-8 flex items-center gap-3 hover:opacity-80 transition">
        <div className="w-10 h-10 flex items-center justify-center">
          <img src="/favicon-removebg-preview.png" alt="SkillProof Logo" className="w-full h-full object-contain" />
        </div>
        <span className="text-xl font-bold text-gray-900">SkillProof</span>
      </a>

      {isLogin ? (
        <LoginForm onToggleForm={() => setIsLogin(false)} />
      ) : (
        <SignupForm onToggleForm={() => setIsLogin(true)} />
      )}
    </div>
  );
}
