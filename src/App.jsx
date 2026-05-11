import { useEffect, useState } from 'react'
import { AnimalCard } from './components/AnimalCard.jsx';
import './App.css'

const carouselImages = [
  { src: "/images/mar1.jpg", caption: "Explorá las profundidades del océano" },
  { src: "/images/mar2.jpg", caption: "Los arrecifes de coral, hogar de miles de especies" },
  { src: "/images/mar3.jpeg", caption: "Protejamos la vida marina para las futuras generaciones" }
];

function App() {
  const [animales, setAnimales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState('');
  const [emailEnviado, setEmailEnviado] = useState(false);
  const [activeTab, setActiveTab] = useState('animales');
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    fetch('https://backend-mundo-marino.onrender.com/api/animales')
      .then(response => {
        if (!response.ok) throw new Error('No se pudo conectar con el servidor');
        return response.json();
      })
      .then(data => setAnimales(data.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex(prev => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async () => {
    if (!email.includes('@') || !email.includes('.')) {
      alert('Por favor ingresá un email válido.');
      return;
    }
    try {
      const response = await fetch('https://backend-mundo-marino.onrender.com/api/suscriptores', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (data.success) {
        setEmailEnviado(true);
        setEmail('');
        setTimeout(() => setEmailEnviado(false), 4000);
      } else {
        alert(data.mensaje);
      }
    } catch (error) {
      alert('Error al conectar con el servidor');
    }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: 'rgba(10, 42, 74, 0.85)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        padding: '0.75rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <img src="/TortugaFavicon.png" alt="logo" style={{ width: 36, height: 36, objectFit: 'contain' }} />
          <span style={{ color: 'white', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '0.5px' }}>
            Mundo Marino
          </span>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '2rem' }}>
          {[
            { label: 'Animales', action: () => { setActiveTab('animales'); scrollToSection('contenido'); } },
            { label: 'Importancia', action: () => { setActiveTab('importancia'); scrollToSection('contenido'); } },
            { label: 'Contacto', action: () => scrollToSection('contacto') },
          ].map(({ label, action }) => (
            <button key={label} onClick={action} style={{
              background: 'none', border: 'none', color: 'rgba(255,255,255,0.85)',
              fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
              transition: 'color 0.2s', padding: '0.25rem 0'
            }}
              onMouseEnter={e => e.target.style.color = 'white'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.85)'}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── CARRUSEL ── */}
      <div style={{ position: 'relative', height: '100vh', overflow: 'hidden', width: '100%' }}>
        {carouselImages.map((img, i) => (
          <div key={i} style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${img.src})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            opacity: i === carouselIndex ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.6))',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <div className="text-center text-white px-3">
                <h1 className="display-2 fw-bold mb-3" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                  Mundo Marino
                </h1>
                <p className="fs-4" style={{ textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}>{img.caption}</p>
                <button
                  onClick={() => scrollToSection('contenido')}
                  style={{
                    marginTop: '2rem', padding: '0.75rem 2rem',
                    background: 'rgba(255,255,255,0.2)', border: '2px solid white',
                    borderRadius: '50px', color: 'white', fontWeight: 600,
                    fontSize: '1rem', cursor: 'pointer', backdropFilter: 'blur(4px)',
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.35)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                >
                  Explorar ↓
                </button>
              </div>
            </div>
          </div>
        ))}

        <button onClick={() => setCarouselIndex(prev => (prev - 1 + carouselImages.length) % carouselImages.length)}
          style={{ position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', fontSize: 64, color: 'white', cursor: 'pointer', textShadow: '0 2px 8px rgba(0,0,0,0.8)', lineHeight: 1, padding: 0 }}
        >❮</button>
        <button onClick={() => setCarouselIndex(prev => (prev + 1) % carouselImages.length)}
          style={{ position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', fontSize: 64, color: 'white', cursor: 'pointer', textShadow: '0 2px 8px rgba(0,0,0,0.8)', lineHeight: 1, padding: 0 }}
        >❯</button>

        <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8 }}>
          {carouselImages.map((_, i) => (
            <button key={i} onClick={() => setCarouselIndex(i)}
              style={{ width: i === carouselIndex ? 24 : 10, height: 10, borderRadius: 5, border: 'none', background: i === carouselIndex ? 'white' : 'rgba(255,255,255,0.5)', cursor: 'pointer', transition: 'all 0.3s' }}
            />
          ))}
        </div>
      </div>

      {/* ── CONTENIDO ── */}
      <div id="contenido" className="container-fluid px-5 mt-4">
        <ul className="nav nav-tabs justify-content-center mb-4">
          <li className="nav-item">
            <button className={`nav-link fw-semibold ${activeTab === 'animales' ? 'active' : ''}`} onClick={() => setActiveTab('animales')}>
              🐠 Animales Marinos
            </button>
          </li>
          <li className="nav-item">
            <button className={`nav-link fw-semibold ${activeTab === 'importancia' ? 'active' : ''}`} onClick={() => setActiveTab('importancia')}>
              🌍 Importancia del Mar
            </button>
          </li>
        </ul>

        {activeTab === 'animales' && (
          <>
            {loading && <div className="text-center py-5"><div className="spinner-border text-primary" role="status" /><p className="mt-2 text-muted">Cargando animales...</p></div>}
            {error && <div className="alert alert-danger text-center">{error}</div>}
            {!loading && !error && (
              <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
                {animales.map(animal => <AnimalCard key={animal.id} animal={animal} />)}
              </div>
            )}
          </>
        )}

        {activeTab === 'importancia' && (
          <div className="row justify-content-center g-4 pb-4">
            {[
              { emoji: '🫁', titulo: 'Producen el 50% del oxígeno', texto: 'El fitoplancton marino genera la mitad del oxígeno que respiramos. El océano es el pulmón más grande del planeta.' },
              { emoji: '🌡️', titulo: 'Regulan el clima', texto: 'Los océanos absorben el 30% del CO₂ y el 90% del calor extra generado por el cambio climático.' },
              { emoji: '🍽️', titulo: 'Fuente de alimento', texto: 'Más de 3 mil millones de personas dependen del mar como principal fuente de proteína.' },
              { emoji: '💊', titulo: 'Medicina y ciencia', texto: 'Muchos medicamentos modernos tienen origen marino e inspiran tratamientos contra el cáncer.' },
              { emoji: '⚠️', titulo: 'Está en peligro', texto: 'La contaminación plástica, la pesca excesiva y el cambio climático amenazan el ecosistema marino.' },
              { emoji: '🤝', titulo: '¿Qué podés hacer?', texto: 'Reducí plásticos de un solo uso, elegí productos sostenibles y apoyá organizaciones de conservación.' },
            ].map(({ emoji, titulo, texto }) => (
              <div className="col-md-4" key={titulo}>
                <div className="importancia-card h-100 shadow-sm">
                  <div style={{ fontSize: '2.5rem' }}>{emoji}</div>
                  <h5 className="fw-bold text-primary mt-2">{titulo}</h5>
                  <p style={{ color: '#334155', fontSize: '0.875rem', lineHeight: 1.6 }}>{texto}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── FORMULARIO ── */}
        <div id="contacto" className="row justify-content-center mt-5 mb-2">
          <div className="col-md-6">
            <section className="p-4 bg-white rounded-4 shadow-sm border-top border-primary border-4">
              <h3 className="text-center mb-4">¿Deseas saber más?</h3>
              {emailEnviado && <div className="alert alert-success text-center py-2">✅ ¡Gracias! Te enviamos la guía a tu correo.</div>}
              <div className="mb-3">
                <label className="form-label fw-bold">Tu correo electrónico</label>
                <input type="email" className="form-control form-control-lg" placeholder="ejemplo@correo.com"
                  value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
              </div>
              <button className="btn btn-primary btn-lg w-100 shadow-sm" onClick={handleSubmit}>
                Suscribirme a la guía
              </button>
            </section>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{
        marginTop: '3rem',
        background: 'rgba(0,0,0,0.35)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        padding: '2.5rem 2rem',
        textAlign: 'center',
        color: 'rgba(255,255,255,0.7)'
      }}>
        <img src="/TortugaFavicon.png" alt="logo" style={{ width: 48, height: 48, objectFit: 'contain', marginBottom: '0.5rem' }} />
        <p style={{ fontWeight: 700, fontSize: '1.1rem', color: 'white', margin: 0 }}>Mundo Marino</p>
        <p style={{ fontSize: '0.85rem', marginTop: '0.4rem', marginBottom: '1rem' }}>
          Un proyecto dedicado a la conservación y el conocimiento de la vida marina.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', fontSize: '0.85rem', flexWrap: 'wrap' }}>
          <button onClick={() => { setActiveTab('animales'); scrollToSection('contenido'); }}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>
            Animales Marinos
          </button>
          <button onClick={() => { setActiveTab('importancia'); scrollToSection('contenido'); }}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>
            Importancia del Mar
          </button>
          <button onClick={() => scrollToSection('contacto')}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>
            Contacto
          </button>
        </div>
        <p style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
          © 2026 Mundo Marino — Hecho por Flor
        </p>
      </footer>

    </div>
  );
}

export default App;
