const links = {
  Home:      ['Offerings', 'Case Studies', 'About Us', 'Contact'],
  Solutions: ['Adarshan', 'Adhyayan', 'Ashray'],
  'Get In Touch': ['hello@kartar.ai', 'LinkedIn', 'Twitter / X', 'Ahmedabad, India'],
};

export default function Footer() {
  return (
    <footer
      className="bg-ink"
      style={{ borderTop: '0.5px solid rgba(255,255,255,0.05)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-7 h-7 flex items-center justify-center font-display font-bold text-white text-xs"
                style={{ background: '#4A1FBF', borderRadius: '5px' }}
              >
                K
              </div>
              <span className="font-display font-semibold text-sm uppercase text-white tracking-tight">
                Kartar<span style={{ color: '#4A1FBF' }}>.</span>AI
              </span>
            </div>
            <p
              className="font-mono"
              style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', lineHeight: '1.85', fontWeight: 300, maxWidth: '200px' }}
            >
              // Revolutionising businesses through strategic AI implementation. Delivering next-generation solutions that enable sustainable growth.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <div
                className="eyebrow mb-3"
                style={{ color: 'rgba(255,255,255,0.25)' }}
              >
                {section}
              </div>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="transition-colors hover:text-white"
                      style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-6"
          style={{ borderTop: '0.5px solid rgba(255,255,255,0.06)' }}
        >
          <span
            className="font-mono"
            style={{ fontSize: '9px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.08em' }}
          >
            © 2025 Kartar AI Labs — All rights reserved
          </span>
          <span
            className="font-display font-semibold"
            style={{ fontSize: '14px', color: 'rgba(255,255,255,0.15)', letterSpacing: '-0.01em' }}
          >
            KARTAR<span style={{ color: '#4A1FBF' }}>.</span>AI × 2025
          </span>
        </div>
      </div>
    </footer>
  );
}
