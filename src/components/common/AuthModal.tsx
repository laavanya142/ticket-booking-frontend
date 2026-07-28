import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Smartphone, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, login } = useAuth();
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [inputValue, setInputValue] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [otpValue, setOtpValue] = useState(['1', '2', '3', '4', '5', '6']);

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    login(inputValue, nameInput.trim() || undefined);
    setStep('input');
    setInputValue('');
    setNameInput('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-md overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 text-white shadow-2xl p-6"
        >
          <button
            onClick={() => {
              closeAuthModal();
              setStep('input');
            }}
            className="absolute top-4 right-4 p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
            aria-label="Close auth modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Logo Brand Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/10 text-red-500 font-black tracking-tight text-xl mb-2 border border-red-500/20">
              <span className="bg-red-600 text-white px-1.5 py-0.5 rounded text-sm font-black">SHOW</span>TIX
            </div>
            <h2 className="text-xl font-bold text-white">Get Started with ShowTix</h2>
            <p className="text-xs text-zinc-400 mt-1">Unlock exclusive tickets, personalized recommendations & fast checkout</p>
          </div>

          {step === 'input' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Mobile Number or Email
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400">
                    {inputValue.includes('@') ? <Mail className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. +91 9876543210 or name@gmail.com"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Full Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alex Sharma"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-800 border border-zinc-700 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-semibold text-sm shadow-lg shadow-red-600/25 transition"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 pt-2 text-[11px] text-zinc-400 justify-center">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Your details are secure with end-to-end encryption</span>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5 text-center">
              <div>
                <p className="text-sm text-zinc-300">
                  Enter the 6-digit OTP sent to <span className="font-semibold text-white">{inputValue}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setStep('input')}
                  className="text-xs text-red-400 hover:underline mt-1"
                >
                  Change number/email
                </button>
              </div>

              {/* OTP Boxes */}
              <div className="flex justify-center gap-2">
                {otpValue.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => {
                      const newOtp = [...otpValue];
                      newOtp[idx] = e.target.value;
                      setOtpValue(newOtp);
                    }}
                    className="w-10 h-12 text-center text-lg font-bold rounded-xl bg-zinc-800 border border-zinc-700 text-white focus:border-red-500 focus:outline-none"
                  />
                ))}
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs py-2 px-3 rounded-lg">
                Demo OTP pre-filled: <strong>123456</strong>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white font-semibold text-sm shadow-lg shadow-red-600/25 transition"
              >
                Verify & Login
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
