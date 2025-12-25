'use client';

import { useState, useMemo } from 'react';
import { Eye, EyeOff } from 'lucide-react';

function getStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score; // 0–4
}

export default function PasswordFields() {
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const strength = useMemo(() => getStrength(password), [password]);
  const passwordsMatch = password === confirm;

  const strengthText = ['Very weak', 'Weak', 'Okay', 'Strong', 'Very strong'];
  const strengthColor = [
    'bg-red-500',
    'bg-orange-500',
    'bg-yellow-500',
    'bg-blue-500',
    'bg-green-500',
  ];

  return (
    <div className="space-y-4">
      {/* Password */}
      <div className="space-y-2">
        <label className="block text-sm text-zinc-300">Password</label>
        <div className="relative">
          <input
            name="password"
            type={show ? 'text' : 'password'}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a strong password"
            className="w-full rounded-xl bg-zinc-900/70 px-3 py-2.5 pr-12 text-zinc-100 outline-none ring-1 ring-white/10 focus:ring-2 focus:ring-blue-500/60"
          />

          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute inset-y-0 right-3 flex items-center text-zinc-400 hover:text-zinc-200"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Strength meter */}
        <div className="mt-2">
          <div className="flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  strength > i ? strengthColor[strength] : 'bg-zinc-700'
                }`}
              />
            ))}
          </div>
          {password && (
            <p className="mt-1 text-xs text-zinc-400">
              Strength: <span className="text-zinc-200">{strengthText[strength]}</span>
            </p>
          )}
        </div>
      </div>

      {/* Confirm password */}
      {/* <div className="space-y-2">
        <label className="block text-sm text-zinc-300">Confirm password</label>
        <input
          type={show ? 'text' : 'password'}
          required
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Re-enter password"
          className={`w-full rounded-xl bg-zinc-900/70 px-3 py-2.5 text-zinc-100 outline-none ring-1 transition
            ${
              confirm && !passwordsMatch
                ? 'ring-red-500/60 focus:ring-red-500'
                : 'ring-white/10 focus:ring-blue-500/60'
            }`}
        />

        {confirm && !passwordsMatch && (
          <p className="text-xs text-red-400">Passwords do not match</p>
        )}
      </div> */}
    </div>
  );
}
