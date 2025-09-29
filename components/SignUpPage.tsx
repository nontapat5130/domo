import React, { useState } from 'react';
import { ArrowLeftIcon } from './icons/Icons';
import { auth, createUserWithEmailAndPassword } from '../services/firebaseService';
import type { AuthError } from 'firebase/auth';

interface SignUpPageProps {
  onBack: () => void;
  onGoToLogin: () => void;
  onSuccess: () => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({ onBack, onGoToLogin, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const handleFirebaseError = (err: AuthError): string => {
    console.error("Firebase SignUp Error:", err.code);
    switch (err.code) {
      case 'auth/email-already-in-use':
        return 'อีเมลนี้ถูกใช้งานแล้ว';
      case 'auth/invalid-email':
        return 'รูปแบบอีเมลไม่ถูกต้อง';
      case 'auth/weak-password':
        return 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร';
      default:
        return 'เกิดข้อผิดพลาดในการสมัครสมาชิก กรุณาลองใหม่อีกครั้ง';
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
      await createUserWithEmailAndPassword(auth, email, password);
      onSuccess();
    } catch (err) {
      setError(handleFirebaseError(err as AuthError));
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = "w-full bg-gray-800 border border-gray-700 rounded-md py-3 px-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors";
  const buttonClass = "w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 px-6 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-900">
       <div className="w-full max-w-md">
        <button onClick={onBack} className="absolute top-4 left-4 p-2 rounded-full hover:bg-gray-800 transition-colors text-gray-400 hover:text-white" aria-label="Back to home">
          <ArrowLeftIcon />
        </button>
        <div className="bg-gray-950/50 backdrop-blur-sm border border-gray-800 p-8 rounded-2xl shadow-2xl">
          <h1 className="text-3xl font-bold text-white text-center mb-6">สมัครสมาชิก</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">อีเมล</label>
              <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className={inputClass} required autoComplete="email" />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">รหัสผ่าน (อย่างน้อย 6 ตัวอักษร)</label>
              <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} className={inputClass} required autoComplete="new-password" />
            </div>
            {error && (
              <p className="text-sm text-red-400 bg-red-900/20 p-3 rounded-md text-center animate-fade-in">
                {error}
              </p>
            )}
            <div className="pt-2">
              <button type="submit" className={buttonClass} disabled={!email || !password || isLoading}>
                {isLoading ? 'กำลังสมัคร...' : 'สมัครสมาชิก'}
              </button>
            </div>
          </form>
           <p className="text-center text-gray-400 mt-6 text-sm">
            มีบัญชีอยู่แล้ว?{' '}
            <button onClick={onGoToLogin} className="font-semibold text-blue-400 hover:text-blue-300">
              เข้าสู่ระบบ
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};