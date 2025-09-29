import React, { useState } from 'react';
import { ArrowLeftIcon } from './icons/Icons';
import { auth, signInWithEmailAndPassword } from '../services/firebaseService';
import type { AuthError } from 'firebase/auth';

interface LoginPageProps {
  onBack: () => void;
  onGoToSignUp: () => void;
  onSuccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onBack, onGoToSignUp, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFirebaseError = (err: AuthError): string => {
    console.error("Firebase Login Error:", err.code);
    switch (err.code) {
      case 'auth/invalid-email':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
      case 'auth/too-many-requests':
        return 'ตรวจพบกิจกรรมที่น่าสงสัย บัญชีของคุณถูกระงับชั่วคราว';
      default:
        return 'เกิดข้อผิดพลาดที่ไม่คาดคิด กรุณาลองใหม่อีกครั้ง';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || !auth) {
      if (!auth) {
        setError("ระบบยืนยันตัวตนไม่พร้อมใช้งาน");
      }
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onSuccess();
    } catch (err) {
      setError(handleFirebaseError(err as AuthError));
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = "w-full bg-gray-800 border border-gray-700 rounded-md py-3 px-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors";
  const buttonClass = "w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900">
      <div className="w-full max-w-md">
        <button onClick={onBack} className="absolute top-4 left-4 p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" aria-label="Back to home">
          <ArrowLeftIcon />
        </button>
        <div className="bg-gray-950/50 backdrop-blur-sm border border-gray-800 p-8 rounded-2xl shadow-2xl">
          <h1 className="text-3xl font-bold text-white text-center mb-6">เข้าสู่ระบบ</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">อีเมล</label>
              <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className={inputClass} required autoComplete="email" />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">รหัสผ่าน</label>
              <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} className={inputClass} required autoComplete="current-password" />
            </div>
            {error && (
              <p className="text-sm text-red-400 bg-red-900/20 p-3 rounded-md text-center animate-fade-in">
                {error}
              </p>
            )}
            <div className="pt-2">
              <button type="submit" className={buttonClass} disabled={!email || !password || isLoading}>
                {isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
              </button>
            </div>
          </form>
          <p className="text-center text-gray-400 mt-6 text-sm">
            ยังไม่มีบัญชี?{' '}
            <button onClick={onGoToSignUp} className="font-semibold text-blue-400 hover:text-blue-300">
              สมัครสมาชิก
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};