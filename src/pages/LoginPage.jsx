import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Logo from '../components/Logo';

export default function LoginPage() {
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [resendSeconds, setResendSeconds] = useState(30);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (step !== 'otp' || resendSeconds <= 0) return undefined;
    const id = setInterval(() => {
      setResendSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [step, resendSeconds]);

  const handleContinue = (e) => {
    e.preventDefault();
    if (mobile.replace(/\D/g, '').length < 10) return;
    setStep('otp');
    setResendSeconds(30);
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 50);
  };

  const handleOtpChange = (idx, value) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[idx] = digit;
    setOtp(next);
    if (digit && idx < 3) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    navigate('/account');
  };

  const formattedTimer = `0:${String(resendSeconds).padStart(2, '0')}`;

  return (
    <div className="tz-container py-12 sm:py-16">
      <div className="max-w-md mx-auto bg-cardBg border border-borderWarm rounded-[24px] p-6 sm:p-8 shadow-sm">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>

        {step === 'phone' ? (
          <form onSubmit={handleContinue}>
            <h1 className="font-heading font-extrabold text-2xl text-ink text-center">
              Login or sign up
            </h1>
            <p className="text-sm text-muted text-center mt-1.5">
              Enter your mobile number to access your organic pantry &amp; orders.
            </p>

            <div className="mt-6">
              <label htmlFor="tz-mobile-input" className="block text-xs font-bold text-ink mb-2">
                Mobile number
              </label>
              <div className="flex items-center rounded-[12px] border border-borderWarm bg-pageBg focus-within:bg-white focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 overflow-hidden">
                <span className="px-3.5 py-3 text-sm font-bold text-ink border-r border-borderWarm select-none">
                  +91
                </span>
                <input
                  id="tz-mobile-input"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter 10-digit mobile number"
                  className="flex-1 min-h-[48px] px-3.5 bg-transparent text-sm font-semibold text-ink placeholder:text-muted focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={mobile.length < 10}
              className="mt-5 w-full min-h-[50px] rounded-[12px] bg-action hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
            </button>

            <p className="mt-4 text-xs text-muted text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>UI preview only — any 4-digit OTP signs you in.</span>
            </p>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <h1 className="font-heading font-extrabold text-2xl text-ink text-center">
              Enter verification code
            </h1>
            <p className="text-sm text-muted text-center mt-1.5">
              OTP sent to <span className="font-bold text-ink">+91 {mobile}</span>{' '}
              <button
                type="button"
                onClick={() => {
                  setStep('phone');
                  setOtp(['', '', '', '']);
                }}
                className="text-action font-bold underline ml-1 min-h-[44px] inline-flex items-center"
              >
                Change
              </button>
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  aria-label={`OTP digit ${idx + 1}`}
                  className="w-14 h-14 text-center font-heading font-extrabold text-xl rounded-[12px] border-2 border-borderWarm bg-pageBg focus:bg-white focus:border-primary focus:outline-none"
                />
              ))}
            </div>

            <button
              type="submit"
              className="mt-6 w-full min-h-[50px] rounded-[12px] bg-action hover:bg-primary text-white font-bold text-sm transition-colors"
            >
              Verify &amp; continue
            </button>

            <div className="mt-4 text-center">
              {resendSeconds > 0 ? (
                <p className="text-xs font-semibold text-muted">
                  Resend OTP in <span className="text-ink tabular-nums">{formattedTimer}</span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setResendSeconds(30)}
                  className="min-h-[44px] px-3 text-xs font-bold text-primary hover:underline"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
