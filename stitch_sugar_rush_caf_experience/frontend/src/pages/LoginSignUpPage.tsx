import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/mockData';

export const LoginSignUpPage: React.FC = () => {
  const { loginWithCredentials, registerAccount, demoLogin } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [forgotNotice, setForgotNotice] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmitting(true);
    try {
      await loginWithCredentials(loginEmail, loginPassword);
      navigate('/profile');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSubmitting(true);
    try {
      await registerAccount(signupName, signupEmail, signupPassword);
      navigate('/profile');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to create account');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleContinue = async () => {
    setAuthError(null);
    await demoLogin();
    navigate('/profile');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-gutter-lg bg-gradient-to-br from-surface via-primary-container/40 to-tertiary/40">
      <div className="max-w-5xl w-full bg-surface-container-lowest rounded-xl border border-outline-variant shadow-md overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual Welcome Panel */}
        <div className="lg:col-span-5 relative bg-primary-container p-gutter-xl flex flex-col justify-between gap-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-on-primary-container font-label text-label-md hover:underline"
          >
            <span className="material-symbols-outlined text-title-md">arrow_back</span>
            <span>Back to Café</span>
          </Link>

          <div>
            <span className="font-body text-body-md text-accent-deep italic">
              Life is Sweeter Here!
            </span>
            <h1 className="font-display text-display-md-mobile text-on-surface mt-1">
              Welcome Back, Sweet Tooth!
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-2">
              Sign in to track your dessert deliveries, save your favourite cakes, and earn sweet loyalty rewards.
            </p>
          </div>

          <div className="rounded-lg overflow-hidden border-2 border-surface-container-lowest shadow-sm">
            <img
              src={IMAGES.cupcake}
              alt="Pastel buttercream cupcakes"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>

        {/* Right Auth Form Panel */}
        <div className="lg:col-span-7 p-gutter-xl flex flex-col justify-center gap-6">
          {/* Toggle Tabs */}
          <div className="inline-flex p-1 rounded-full bg-secondary-container self-start">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setForgotNotice(false);
              }}
              className={`px-6 py-2 rounded-full font-label text-label-md transition-all ${
                mode === 'login'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setForgotNotice(false);
              }}
              className={`px-6 py-2 rounded-full font-label text-label-md transition-all ${
                mode === 'signup'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant'
              }`}
            >
              Sign Up
            </button>
          </div>

          {mode === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Email Address</span>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="meera@example.com"
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-label text-label-md text-on-surface">Password</span>
                  <button
                    type="button"
                    onClick={() => setForgotNotice(true)}
                    className="font-body text-body-sm text-accent-deep hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 text-on-surface-variant"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </label>

              {forgotNotice && (
                <p className="font-body text-body-sm text-accent-deep">
                  Password reset instructions have been sent to your email address.
                </p>
              )}

              {authError && (
                <p className="font-body text-body-sm text-error">{authError}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity mt-1 disabled:opacity-60"
              >
                {submitting ? 'Signing In...' : 'Sign In to Sugar Rush'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Full Name</span>
                <input
                  type="text"
                  required
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  placeholder="Meera Nair"
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Email Address</span>
                <input
                  type="email"
                  required
                  value={signupEmail}
                  onChange={(e) => setSignupEmail(e.target.value)}
                  placeholder="meera@example.com"
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">Create Password</span>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="rounded-md bg-surface border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-accent-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
              </label>

              {authError && (
                <p className="font-body text-body-sm text-error">{authError}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-accent-deep text-on-accent-deep font-label text-label-lg shadow-sm hover:opacity-90 transition-opacity mt-1 disabled:opacity-60"
              >
                {submitting ? 'Creating Account...' : 'Create Sweet Account'}
              </button>
            </form>
          )}

          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-outline-variant" />
            <span className="mx-3 font-body text-body-sm text-on-surface-variant">
              or continue with
            </span>
            <div className="flex-grow border-t border-outline-variant" />
          </div>

          <button
            type="button"
            onClick={handleGoogleContinue}
            className="w-full py-3 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-md flex items-center justify-center gap-2.5 hover:bg-primary-container transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.5 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};
