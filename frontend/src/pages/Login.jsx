import React, { useState } from 'react';
import { Mail, Lock, ShieldCheck, ArrowRight, Loader2, GraduationCap } from 'lucide-react';

const Login = ({ onLoginSuccess }) => {
  const [step, setStep] = useState(1); // 1 = Credentials, 2 = Verification Code
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  
  // Simulated Backend State
  const [expectedCode, setExpectedCode] = useState('');

  const handleCredentialSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);

    // Simulate API call to verify credentials
    setTimeout(() => {
      // Generate a random 6-digit code
      const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
      setExpectedCode(generatedCode);
      setIsLoading(false);
      setStep(2);
      
      // SIMULATION: This alert acts as the user checking their real email inbox
      setTimeout(() => {
        alert(`🔔 SIMULATED EMAIL INBOX 🔔\n\nTo: ${email}\n\nYour EduVerse Verification Code is: ${generatedCode}\n\nDo not share this code with anyone.`);
      }, 500);

    }, 1500);
  };

  const handleVerificationSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call to verify the 2FA code
    setTimeout(() => {
      setIsLoading(false);
      if (verificationCode === expectedCode) {
        onLoginSuccess(); // Successfully logs the user in
      } else {
        setError('Invalid verification code. Please try again.');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#060a14] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      
      {/* Background abstract decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px]"></div>

      <div className="bg-[#111827]/80 backdrop-blur-xl border border-slate-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative z-10">
        
        {/* Header */}
        <div className="p-8 text-center border-b border-slate-800/50 bg-slate-900/30">
          <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.4)] mx-auto mb-4">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-wide">EduVerse</h2>
          <p className="text-sm text-blue-400 font-medium mt-1">Department Head Console</p>
        </div>

        {/* Form Body */}
        <div className="p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-900/20 border border-red-500/50 rounded-lg text-sm text-red-400 text-center">
              {error}
            </div>
          )}

          {step === 1 ? (
            <form onSubmit={handleCredentialSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Institutional Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-slate-500" />
                  </div>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    placeholder="head@eduverse.edu"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock size={18} className="text-slate-500" />
                  </div>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 transition"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : "Sign In"}
                {!isLoading && <ArrowRight size={18} />}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerificationSubmit} className="space-y-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-indigo-500/20 border border-indigo-500/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="text-indigo-400" size={24} />
                </div>
                <h3 className="text-lg font-medium text-white mb-2">Two-Step Verification</h3>
                <p className="text-sm text-slate-400">
                  We've sent a 6-digit verification code to <br/>
                  <span className="text-slate-200 font-medium">{email}</span>
                </p>
              </div>

              <div>
                <input 
                  type="text" 
                  maxLength="6"
                  required
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/[^0-9]/g, ''))} // Only allow numbers
                  className="w-full px-4 py-4 text-center text-2xl tracking-[0.5em] font-mono bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition placeholder:text-slate-600 placeholder:tracking-normal"
                  placeholder="000000"
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading || verificationCode.length !== 6}
                className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 transition"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : "Verify & Login"}
              </button>

              <button 
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-sm text-slate-400 hover:text-white transition"
              >
                Back to Login
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;