import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Lock, Mail, RotateCcw } from 'lucide-react';
import { SnapitLogo } from '../components/SnapitLogo';
import { useAppState } from '../context/AppStateContext';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AuthPage() {
  const { state, navigate, setAuthMode, loginUser } = useAppState();
  const mode = state.authMode;
  const isRegister = mode === 'register';

  const [email, setEmail] = useState('claire@northwind.co');
  const [password, setPassword] = useState('northwind2026');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [confirmError, setConfirmError] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validEmail = email.trim().includes('@') && email.trim().includes('.');
    const validPassword = password.length >= 8;
    const validConfirm = !isRegister || password === confirmPassword;

    setEmailError(!validEmail);
    setPasswordError(!validPassword);
    setConfirmError(!validConfirm);

    if (validEmail && validPassword && validConfirm) {
      loginUser(email, isRegister ? 'onboarding' : 'dashboard');
    }
  };

  return (
    <div className="bg-soft-ivory text-charcoal-brown font-body antialiased min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* Left Brand Panel */}
      <aside className="bg-light-surface-warm p-8 md:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-warm-border">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('landing')}
            aria-label="Snapit home"
            className="flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded-lg"
          >
            <SnapitLogo className="h-9" framed />
          </button>
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="text-[12px] font-medium text-cherry hover:underline transition-colors duration-150"
          >
            Back to site
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="my-12 lg:my-0 flex flex-col gap-8 max-w-md"
        >
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-[32px] leading-[38px] md:text-[40px] md:leading-[46px] font-semibold tracking-[-0.015em] text-charcoal-brown text-balance">
              Business, made <span className="text-cherry italic">effortless.</span>
            </h1>
            <p className="text-[14px] leading-[22px] text-charcoal-brown">
              One calm, connected workspace for your CRM, sales pipeline, tasks, and automated workflows.
            </p>
          </div>

          {/* Minimal Abstract Editorial Graphic in Cherry & Matcha */}
          <div className="bg-white rounded-lg border border-warm-border p-6 shadow-xs">
            <svg viewBox="0 0 360 180" className="w-full h-40" aria-hidden="true">
              <rect x="12" y="16" width="152" height="148" rx="8" fill="#FAF8F3" stroke="#D8D0C2" />
              <rect x="28" y="34" width="68" height="10" rx="4" fill="#780F0F" />
              <rect x="28" y="54" width="112" height="8" rx="4" fill="#D8D0C2" />
              <rect x="28" y="72" width="94" height="8" rx="4" fill="#D8D0C2" />
              <rect x="28" y="114" width="120" height="32" rx="6" fill="#E6EFBD" />
              <circle cx="48" cy="130" r="7" fill="#780F0F" />
              <rect x="64" y="126" width="66" height="8" rx="4" fill="#4A5A12" />

              <rect x="184" y="16" width="164" height="68" rx="8" fill="#ACC048" />
              <rect x="202" y="34" width="84" height="9" rx="4" fill="#1C1815" />
              <rect x="202" y="52" width="52" height="14" rx="4" fill="#780F0F" />

              <rect x="184" y="96" width="164" height="68" rx="8" fill="#780F0F" />
              <rect x="202" y="114" width="76" height="9" rx="4" fill="#FAF8F3" />
              <circle cx="320" cy="130" r="14" fill="#ACC048" opacity="0.35" />
              <circle cx="320" cy="130" r="6" fill="#ACC048" />
            </svg>
          </div>
        </motion.div>

        <p className="text-[13px] text-charcoal-brown">
          Trusted by 4,200+ modern teams across North America and Europe.
        </p>
      </aside>

      {/* Right Auth Form Panel */}
      <main className="bg-white p-8 md:p-14 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT }}
          className="w-full max-w-md flex flex-col gap-6"
        >
          {/* Mode Switcher */}
          <div className="inline-grid grid-cols-2 p-1 rounded-lg bg-soft-ivory border border-warm-border">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setConfirmError(false);
              }}
              className={`py-2 rounded text-[14px] font-medium transition-colors duration-150 ${
                !isRegister
                  ? 'bg-white text-charcoal-brown shadow-sm'
                  : 'text-light-on-surface-variant hover:text-charcoal-brown'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setForgotNotice(false);
              }}
              className={`py-2 rounded text-[14px] font-medium transition-colors duration-150 ${
                isRegister
                  ? 'bg-white text-charcoal-brown shadow-sm'
                  : 'text-light-on-surface-variant hover:text-charcoal-brown'
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
              {isRegister ? 'Create Your Account' : 'Welcome Back'}
            </h2>
            <p className="text-[14px] leading-[22px] text-light-on-surface-variant">
              {isRegister
                ? 'Start your 14-day Snapit workspace in under two minutes.'
                : 'Enter your credentials to open your Snapit workspace.'}
            </p>
          </div>

          {/* Google SSO */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.99 }}
            onClick={() =>
              loginUser(email || 'claire@northwind.co', isRegister ? 'onboarding' : 'dashboard')
            }
            className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded border border-warm-border bg-white text-charcoal-brown hover:bg-matcha-soft text-[14px] font-medium transition-colors duration-150"
          >
            <span className="w-4 h-4 rounded-full border border-charcoal-brown inline-flex items-center justify-center text-[11px] font-bold">
              G
            </span>
            <span>Continue with Google</span>
          </motion.button>

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-warm-border" />
            <span className="px-3 text-[12px] font-medium text-light-on-surface-variant bg-white">
              or with email
            </span>
            <div className="flex-grow border-t border-warm-border" />
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {/* Email */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-[12px] font-medium text-charcoal-brown">Email address</span>
              <div className="relative flex items-center">
                <Mail
                  aria-hidden="true"
                  className="w-[18px] h-[18px] text-muted-text absolute left-3 pointer-events-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="claire@northwind.co"
                  className="w-full rounded border border-warm-border bg-white pl-10 pr-3.5 py-2.5 text-[14px] text-charcoal-brown placeholder:text-muted-text focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none transition-colors duration-150"
                />
              </div>
              {emailError && (
                <span className="text-[13px] text-error" role="alert">
                  Please enter a valid work email address.
                </span>
              )}
            </label>

            {/* Password */}
            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-[12px] font-medium text-charcoal-brown">Password</span>
              <div className="relative flex items-center">
                <Lock
                  aria-hidden="true"
                  className="w-[18px] h-[18px] text-muted-text absolute left-3 pointer-events-none"
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded border border-warm-border bg-white pl-10 pr-10 py-2.5 text-[14px] text-charcoal-brown placeholder:text-muted-text focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none transition-colors duration-150"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 text-muted-text hover:text-charcoal-brown"
                >
                  {showPassword ? (
                    <EyeOff className="w-[18px] h-[18px]" aria-hidden="true" />
                  ) : (
                    <Eye className="w-[18px] h-[18px]" aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordError && (
                <span className="text-[13px] text-error" role="alert">
                  Password must be at least 8 characters.
                </span>
              )}
            </label>

            {/* Confirm Password (Register only) */}
            {isRegister && (
              <motion.label
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-1.5 w-full"
              >
                <span className="text-[12px] font-medium text-charcoal-brown">Confirm password</span>
                <div className="relative flex items-center">
                  <RotateCcw
                    aria-hidden="true"
                    className="w-[18px] h-[18px] text-muted-text absolute left-3 pointer-events-none"
                  />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className="w-full rounded border border-warm-border bg-white pl-10 pr-3.5 py-2.5 text-[14px] text-charcoal-brown placeholder:text-muted-text focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none transition-colors duration-150"
                  />
                </div>
                {confirmError && (
                  <span className="text-[13px] text-error" role="alert">
                    Passwords do not match.
                  </span>
                )}
              </motion.label>
            )}

            {/* Remember Me & Forgot Password */}
            {!isRegister && (
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between gap-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-warm-border text-cherry focus:ring-cherry accent-cherry"
                    />
                    <span className="text-[13px] text-charcoal-brown">Remember Me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotNotice(true)}
                    className="text-[12px] font-medium text-cherry hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                {forgotNotice && (
                  <p className="text-[12px] text-matcha-deep bg-matcha-soft border border-matcha-tint rounded px-3 py-2">
                    A workspace reset link has been prepared for {email || 'your email'}.
                  </p>
                )}
              </div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-cherry text-white hover:bg-cherry-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 transition-colors duration-150 text-[14px] font-medium"
            >
              {isRegister ? 'Create Account' : 'Login to Workspace'}
            </motion.button>
          </form>

          <p className="text-center text-[13px] text-light-on-surface-variant">
            <span>{isRegister ? 'Already have an account?' : 'New to Snapit?'}</span>
            <button
              type="button"
              onClick={() => setAuthMode(isRegister ? 'login' : 'register')}
              className="text-[12px] font-medium text-cherry hover:underline ml-1.5"
            >
              {isRegister ? 'Sign in instead' : 'Create an account'}
            </button>
          </p>
        </motion.div>
      </main>
    </div>
  );
}
