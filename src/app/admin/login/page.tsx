'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  adminBtnPrimaryLg,
  adminErrorBox,
  adminField,
  adminLabel,
  adminLink,
  adminLoginCard,
  adminLoginShell,
  adminSubtitle,
  adminTitle,
} from '../adminUi';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg =
          data.error === 'Invalid credentials'
            ? '이메일 또는 비밀번호가 올바르지 않습니다.'
            : data.error === 'Internal server error'
              ? '서버 오류입니다. Vercel·Supabase 환경 변수와 admin_accounts 테이블을 확인해 주세요.'
              : data.error || '로그인에 실패했습니다.';
        setError(msg);
        setLoading(false);
        return;
      }

      // Full navigation so HttpOnly cookie is sent on the next /api/admin/verify request
      window.location.assign('/admin/dashboard');
      return;
    } catch (err) {
      console.error('Login error:', err);
      setError(
        '네트워크 또는 서버 응답 지연입니다. 잠시 후 다시 시도해 주세요. (첫 요청은 10초 정도 걸릴 수 있습니다.)',
      );
      setLoading(false);
    }
  };

  return (
    <div className={adminLoginShell}>
      <div className="max-w-md w-full">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <h1 className={`text-3xl ${adminTitle} mb-2`}>Wald Lab 관리자</h1>
          <p className={adminSubtitle}>게시판 관리 시스템</p>
        </div>

        {/* Login Form */}
        <div className={adminLoginCard}>
          <h2 className="text-xl font-semibold text-slate-100 mb-6">로그인</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className={adminLabel}>
                이메일
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={adminField}
                placeholder="yhhyun@waldlab.kr"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className={adminLabel}>
                비밀번호
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={adminField}
                placeholder="••••••••"
                required
              />
            </div>

            {error && <div className={adminErrorBox}>{error}</div>}

            <button type="submit" disabled={loading} className={`w-full ${adminBtnPrimaryLg}`}>
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-slate-500">
          <a href="/" className={adminLink}>
            홈페이지로 돌아가기 →
          </a>
        </div>
      </div>
    </div>
  );
}