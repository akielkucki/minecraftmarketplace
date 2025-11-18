'use client';

import { useState } from 'react';

export default function Hero() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Handle signup logic here
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20" style={{ backgroundColor: '#1A1A1D' }}>
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Left: Problem + Solution */}
        <div className="space-y-12">
          {/* Headline - Becker brutal clarity */}
          <h1 className="text-6xl lg:text-7xl font-extrabold tracking-tighter uppercase" style={{ color: '#ECEDEF', letterSpacing: '-0.02em' }}>
            Stop selling<br />
            code for free
          </h1>

          {/* Problem - Direct */}
          <div>
            <p className="text-lg leading-relaxed font-medium" style={{ color: '#C5C7CC' }}>
              Your plugins and scripts solve real problems. Yet somehow, you're underpaid or not paid at all. This works differently.
            </p>
          </div>

          {/* Solution - Ruthless clarity */}
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <span style={{ color: '#8FBCFF' }} className="text-2xl font-bold leading-none">→</span>
              <p className="text-base font-medium leading-relaxed" style={{ color: '#ECEDEF' }}>Control your pricing. 100%.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span style={{ color: '#5EE3E0' }} className="text-2xl font-bold leading-none">→</span>
              <p className="text-base font-medium leading-relaxed" style={{ color: '#ECEDEF' }}>Get paid instantly. No middlemen.</p>
            </div>
            <div className="flex gap-4 items-start">
              <span style={{ color: '#8FBCFF' }} className="text-2xl font-bold leading-none">→</span>
              <p className="text-base font-medium leading-relaxed" style={{ color: '#ECEDEF' }}>Your work stays yours. Forever.</p>
            </div>
          </div>
        </div>

        {/* Right: Signup Form */}
        <div className="lg:pl-8">
          <div className="border p-10 shadow-lg" style={{ backgroundColor: '#2E3440', borderColor: '#5EE3E0', borderWidth: '2px' }}>
            <h2 className="text-3xl font-extrabold tracking-tight mb-2 uppercase" style={{ color: '#ECEDEF', letterSpacing: '-0.02em' }}>
              Launch Today
            </h2>
            <p className="text-sm font-medium mb-8" style={{ color: '#C5C7CC' }}>
              Join developers earning real money.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-xs font-bold tracking-wider mb-3 uppercase" style={{ color: '#C5C7CC' }}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 text-base font-medium focus:outline-none transition-all duration-150"
                  style={{
                    backgroundColor: '#1A1A1D',
                    color: '#ECEDEF',
                    borderWidth: '1px',
                    borderColor: '#5EE3E0',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 12px rgba(94, 227, 224, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 font-bold text-base tracking-wide uppercase hover:shadow-lg transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: '#8FBCFF',
                  color: '#1A1A1D',
                  boxShadow: loading ? 'none' : '0 0 12px rgba(143, 188, 255, 0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(94, 227, 224, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 0 12px rgba(143, 188, 255, 0.3)';
                }}
              >
                {loading ? 'Creating account...' : 'Sign Up Free'}
              </button>

              <p className="text-xs font-medium text-center" style={{ color: '#C5C7CC' }}>
                No credit card. Takes 30 seconds.
              </p>
            </form>

            {/* Social Proof */}
            <div className="mt-10 pt-10 space-y-5" style={{ borderTopWidth: '1px', borderTopColor: '#5EE3E0' }}>
              <p className="text-xs font-bold tracking-widest uppercase" style={{ color: '#5EE3E0' }}>Trusted by</p>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium" style={{ color: '#ECEDEF' }}>2,847+ developers</span>
                  <span style={{ color: '#8FBCFF' }} className="font-bold text-lg">↗</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium" style={{ color: '#ECEDEF' }}>$1.2M+ paid out</span>
                  <span style={{ color: '#5EE3E0' }} className="font-bold text-lg">↗</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium" style={{ color: '#ECEDEF' }}>8,000+ plugins</span>
                  <span style={{ color: '#8FBCFF' }} className="font-bold text-lg">↗</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
