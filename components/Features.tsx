'use client';

export default function Features() {
  const features = [
    {
      title: 'Built by developers.',
      description: 'Not some VC-backed marketplace that doesn\'t understand your market. Made for creators, by creators.',
      accent: '#8FBCFF'
    },
    {
      title: 'No paywalls.',
      description: 'List for free. Sell your work. Keep 100% of earnings. No hidden fees eating into your margins.',
      accent: '#5EE3E0'
    },
    {
      title: 'Instant payouts.',
      description: 'Get paid the same day. Direct to your wallet. No 30-day holds. No excuses. This is how it should work.',
      accent: '#8FBCFF'
    },
    {
      title: 'Your code, your rules.',
      description: 'You own your intellectual property. Exclusive or non-exclusive listings. You decide the terms.',
      accent: '#5EE3E0'
    },
    {
      title: 'Built for scale.',
      description: 'Dashboard built for creators. Analytics that matter. No bloat. Just the metrics that drive growth.',
      accent: '#8FBCFF'
    },
    {
      title: 'Actual support.',
      description: 'Real people. Real answers. Not a chatbot. When you need help, we respond within 24 hours.',
      accent: '#5EE3E0'
    }
  ];

  return (
    <section className="py-32 px-6" style={{ backgroundColor: '#1A1A1D' }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 space-y-6">
          <h2 className="text-6xl font-extrabold tracking-tighter uppercase" style={{ color: '#ECEDEF', letterSpacing: '-0.02em' }}>
            Why creators<br />
            choose us
          </h2>
          <p className="text-lg font-medium max-w-2xl" style={{ color: '#C5C7CC' }}>
            We didn't build another marketplace that ignores what developers actually need. Every feature is ruthlessly focused on one thing: getting you paid for your work.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 border transition-all duration-200 hover:shadow-lg"
              style={{
                backgroundColor: '#2E3440',
                borderColor: feature.accent,
                borderWidth: '1px',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${feature.accent}40`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              {/* Accent line */}
              <div
                className="w-2 h-8 mb-6"
                style={{ backgroundColor: feature.accent }}
              />

              {/* Content */}
              <h3 className="text-xl font-extrabold tracking-tight mb-4 uppercase" style={{ color: '#ECEDEF', letterSpacing: '-0.01em' }}>
                {feature.title}
              </h3>
              <p className="text-base font-medium leading-relaxed" style={{ color: '#C5C7CC' }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="border-t pt-20" style={{ borderColor: '#5EE3E0' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Quick Stats */}
            <div className="space-y-8">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#5EE3E0' }}>
                  The Numbers
                </p>
                <div className="space-y-8">
                  <div>
                    <div className="text-5xl font-extrabold" style={{ color: '#8FBCFF' }}>$1.2M+</div>
                    <p className="text-base font-medium mt-2" style={{ color: '#C5C7CC' }}>paid to creators in the last year</p>
                  </div>
                  <div>
                    <div className="text-5xl font-extrabold" style={{ color: '#5EE3E0' }}>8,000+</div>
                    <p className="text-base font-medium mt-2" style={{ color: '#C5C7CC' }}>plugins & scripts listed</p>
                  </div>
                  <div>
                    <div className="text-5xl font-extrabold" style={{ color: '#8FBCFF' }}>2,847</div>
                    <p className="text-base font-medium mt-2" style={{ color: '#C5C7CC' }}>developers earning every month</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Secondary CTA */}
            <div className="space-y-6">
              <h3 className="text-4xl font-extrabold tracking-tighter uppercase" style={{ color: '#ECEDEF', letterSpacing: '-0.02em' }}>
                Stop waiting.<br />
                Start earning.
              </h3>
              <p className="text-lg font-medium leading-relaxed" style={{ color: '#C5C7CC' }}>
                Your plugins are worth something. The marketplace recognizes that. List your first item in under 5 minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  className="px-8 py-4 font-bold text-base tracking-wide uppercase transition-all duration-150"
                  style={{
                    backgroundColor: '#8FBCFF',
                    color: '#1A1A1D',
                    boxShadow: '0 0 12px rgba(143, 188, 255, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(94, 227, 224, 0.4)';
                    e.currentTarget.style.transform = 'scale(1.02)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 12px rgba(143, 188, 255, 0.3)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  Get Started
                </button>
                <button
                  className="px-8 py-4 font-bold text-base tracking-wide uppercase border transition-all duration-150"
                  style={{
                    borderColor: '#5EE3E0',
                    borderWidth: '2px',
                    color: '#5EE3E0',
                    backgroundColor: 'transparent',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(94, 227, 224, 0.3)';
                    e.currentTarget.style.transform = 'scale(1.02)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  Browse Marketplace
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
