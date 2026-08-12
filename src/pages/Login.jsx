import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, KeyRound, ShieldCheck, AlertCircle, Loader2, ArrowLeft } from 'lucide-react';
import { Star4, Sparkle } from '../components/Doodles';
import { supabase } from '../supabaseClient';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate('/dashboard');
      }
    });
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both your admin email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message || 'Invalid login credentials.');
      } else if (data.session) {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f5ee] flex flex-col justify-center items-center p-6 text-stone-900 relative">
      
      <Star4 className="absolute top-12 left-12 w-8 h-8 text-stone-700 -rotate-12" />
      <Sparkle className="absolute bottom-16 right-16 w-8 h-8 text-amber-500 animate-pulse" />

      <Link 
        to="/" 
        className="absolute top-8 left-8 font-architect text-xs font-bold uppercase tracking-widest text-stone-700 hover:text-stone-950 flex items-center space-x-2 border-2 border-stone-800 bg-white px-4 py-2 rounded-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
      >
        <ArrowLeft size={16} />
        <span>Back to Portfolio</span>
      </Link>

      <div className="w-full max-w-md bg-white p-8 md:p-10 border-2 border-stone-900 rounded-sm shadow-[6px_8px_0px_0px_rgba(0,0,0,0.85)] relative transform -rotate-1">
        
        {/* Tape Top Accent */}
        <div className="tape-strip-top" />

        <div className="text-center mb-8">
          <span className="inline-block bg-[#fef08a] px-3.5 py-1 text-stone-900 font-architect text-xs font-bold tracking-widest uppercase mb-2">
            🔒 Superadmin Portal
          </span>
          <h2 className="font-hand text-5xl font-bold text-stone-950">
            Artist Login
          </h2>
          <p className="font-architect text-xs font-semibold text-stone-600 tracking-wider mt-1">
            AUTHENTICATE WITH SUPABASE
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-100 border border-rose-400 text-rose-900 font-architect text-xs font-bold flex items-center space-x-2 rounded-xs">
            <AlertCircle size={16} className="shrink-0 text-rose-600" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#f8f5ee] border-2 border-stone-800 px-4 py-3 pl-10 font-architect text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
              />
              <Mail size={18} className="absolute left-3 top-3.5 text-stone-500" />
            </div>
          </div>

          <div>
            <label className="block font-architect text-xs font-bold uppercase tracking-widest text-stone-700 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#f8f5ee] border-2 border-stone-800 px-4 py-3 pl-10 font-architect text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:bg-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
              />
              <KeyRound size={18} className="absolute left-3 top-3.5 text-stone-500" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-stone-900 text-white font-architect text-xs font-bold tracking-widest uppercase py-4 border-2 border-stone-950 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.85)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.85)] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                <span>Sign In to Dashboard</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Login;
