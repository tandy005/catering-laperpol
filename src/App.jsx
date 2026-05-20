import { useState, useEffect, useRef } from 'react'
import heroImg from './assets/hero.png'
import logoImg from './assets/Logo.png'
import './index.css'

// =============================================
// CONSTANTS / DATA
// =============================================

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Menu', href: '#menu' },
  { label: 'Paket', href: '#paket' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'Kontak', href: '#kontak' },
]

const FEATURES = [
  {
    icon: '🍱',
    title: 'Nasi Box Harian',
    desc: 'Tersedia nasi box untuk keperluan catering harian kantor, sekolah, maupun instansi dengan menu masakan Indonesia yang lezat.',
  },
  {
    icon: '🚚',
    title: 'Pengiriman Tepat Waktu',
    desc: 'Kami menjamin pengiriman ke area Surabaya dan Sidoarjo tepat waktu sesuai jadwal yang telah disepakati.',
  },
  {
    icon: '👨‍🍳',
    title: 'Masak Segar Setiap Hari',
    desc: 'Semua menu dimasak segar setiap hari menggunakan bahan pilihan tanpa bahan pengawet.',
  },
  {
    icon: '💰',
    title: 'Harga Terjangkau',
    desc: 'Harga bersahabat tanpa mengorbankan kualitas. Ada paket harian, mingguan, dan bulanan yang hemat.',
  },
  {
    icon: '🌿',
    title: 'Bahan Segar & Halal',
    desc: 'Menggunakan bahan baku segar pilihan, halal, dan hygienis. Dimasak di dapur bersih bersertifikasi.',
  },
  {
    icon: '📞',
    title: 'Layanan Konsultasi',
    desc: 'Tim kami siap melayani konsultasi menu dan paket catering sesuai kebutuhan Anda kapan saja.',
  },
]

const MENU_TABS = ['Semua', 'Nasi Box', 'Paket Makan', 'Minuman', 'Snack']

const MENU_ITEMS = [
  {
    emoji: '🍱',
    name: 'Nasi Box Rendang',
    desc: 'Nasi putih dengan rendang sapi empuk, sayur, tempe orek & kerupuk',
    price: 'Rp 25.000',
    category: 'Nasi Box',
    badge: 'Terlaris',
    bg: 'linear-gradient(135deg, #C41E3A, #9B1530)',
  },
  {
    emoji: '🍛',
    name: 'Nasi Box Ayam Bakar',
    desc: 'Nasi putih, ayam bakar kecap bumbu rempah, lalapan & sambal',
    price: 'Rp 22.000',
    category: 'Nasi Box',
    badge: null,
    bg: 'linear-gradient(135deg, #5A7A3A, #3D5A28)',
  },
  {
    emoji: '🥘',
    name: 'Paket Makan Siang',
    desc: 'Nasi + 2 lauk pilihan + sayur + es minum, cocok untuk kantor',
    price: 'Rp 30.000',
    category: 'Paket Makan',
    badge: 'Promo',
    bg: 'linear-gradient(135deg, #1E2E18, #0F1A0A)',
  },
  {
    emoji: '🍗',
    name: 'Nasi Box Ayam Goreng',
    desc: 'Ayam goreng renyah, nasi putih aromatis, tumis kangkung & sambal',
    price: 'Rp 20.000',
    category: 'Nasi Box',
    badge: null,
    bg: 'linear-gradient(135deg, #E03358, #C41E3A)',
  },
  {
    emoji: '🥗',
    name: 'Paket Diet Sehat',
    desc: 'Nasi merah, ayam kukus, urap sayuran, buah potong & jus segar',
    price: 'Rp 35.000',
    category: 'Paket Makan',
    badge: 'Baru',
    bg: 'linear-gradient(135deg, #7BA05A, #5A7A3A)',
  },
  {
    emoji: '🍵',
    name: 'Minuman Segar',
    desc: 'Es teh manis, es jeruk segar, es dawet & minuman tradisional lainnya',
    price: 'Rp 5.000',
    category: 'Minuman',
    badge: null,
    bg: 'linear-gradient(135deg, #2E7D6E, #1B5E50)',
  },
  {
    emoji: '🧁',
    name: 'Paket Snack Box',
    desc: 'Aneka gorengan, risol, lumpia, roti manis + teh/kopi hangat',
    price: 'Rp 15.000',
    category: 'Snack',
    badge: null,
    bg: 'linear-gradient(135deg, #7B3A5A, #5A1E3A)',
  },
  {
    emoji: '🍲',
    name: 'Nasi Box Soto Ayam',
    desc: 'Soto ayam bening khas Surabaya, nasi putih, tauge & bawang goreng',
    price: 'Rp 22.000',
    category: 'Nasi Box',
    badge: null,
    bg: 'linear-gradient(135deg, #9B7A28, #7A5A18)',
  },
  {
    emoji: '🍜',
    name: 'Paket Mie / Bakso',
    desc: 'Mie bakso kuah kaldu gurih dengan pangsit goreng & kerupuk',
    price: 'Rp 18.000',
    category: 'Paket Makan',
    badge: null,
    bg: 'linear-gradient(135deg, #8B2020, #5A1010)',
  },
]

const PACKAGES = [
  {
    name: 'Paket Harian',
    price: '25K',
    period: 'per box / hari',
    popular: false,
    features: [
      'Minimum order 10 box',
      'Nasi + 1 lauk + sayur',
      'Antar area Surabaya',
      'Tanpa biaya antar',
      'Order H-1',
    ],
  },
  {
    name: 'Paket Mingguan',
    price: '22K',
    period: 'per box / hari (5 hari)',
    popular: true,
    features: [
      'Minimum order 10 box',
      'Nasi + 2 lauk + sayur',
      'Antar Surabaya & Sidoarjo',
      'Gratis biaya antar',
      'Menu berganti setiap hari',
      'Laporan menu mingguan',
    ],
  },
  {
    name: 'Paket Bulanan',
    price: '20K',
    period: 'per box / hari (22 hari)',
    popular: false,
    features: [
      'Minimum order 20 box',
      'Nasi + 2 lauk + sayur + buah',
      'Antar Surabaya & Sidoarjo',
      'Gratis biaya antar',
      'Menu variatif tiap hari',
      'Konsultasi menu gratis',
      'Invoice bulanan',
    ],
  },
]

const TESTIMONIALS = [
  {
    stars: '★★★★★',
    text: 'Udah berlangganan 3 bulan buat karyawan kantor. Makanannya selalu segar, tepat waktu, dan karyawan pada suka! Harganya juga sangat bersahabat.',
    name: 'Budi Santoso',
    role: 'HRD Manager, PT. Maju Jaya',
    color: '#C41E3A',
    initial: 'B',
  },
  {
    stars: '★★★★★',
    text: 'Catering buat acara arisan 50 orang, semuanya puas! Menu rendangnya juara, porsinya juga mantap. Pasti bakal pesen lagi!',
    name: 'Siti Rahayu',
    role: 'Ibu RT, Kemayoran Surabaya',
    color: '#5A7A3A',
    initial: 'S',
  },
  {
    stars: '★★★★☆',
    text: 'Cocok banget buat catering kantor. Adminnya ramah, responsif di WhatsApp. Pengirimannya on time terus. Recommended!',
    name: 'Ahmad Fauzi',
    role: 'Staff Keuangan, CV. Berkah',
    color: '#1E2E18',
    initial: 'A',
  },
  {
    stars: '★★★★★',
    text: 'Paket mingguan untuk 30 anak pesantren alhamdulillah cocok banget. Makanannya halal terjamin, variasi menu tiap hari tidak bosan.',
    name: 'Ustadz Hamid',
    role: 'Pengurus Pesantren Sidoarjo',
    color: '#7BA05A',
    initial: 'U',
  },
  {
    stars: '★★★★★',
    text: 'Baru coba satu bulan, sudah ketagihan! Menu soto ayamnya bikin kangen masakan rumah. Lanjut langganan terus deh!',
    name: 'Dewi Permata',
    role: 'Mahasiswi Universitas Surabaya',
    color: '#9B1530',
    initial: 'D',
  },
  {
    stars: '★★★★★',
    text: 'Pesanan catering untuk workshop 100 orang berjalan lancar. Penyajian rapi, makanan masih hangat saat diterima. Top markotop!',
    name: 'Rizky Pratama',
    role: 'Event Organizer, Surabaya',
    color: '#2E7D6E',
    initial: 'R',
  },
]

const GALLERY_ITEMS = [
  { emoji: '🍱', bg: 'linear-gradient(135deg, #C41E3A, #9B1530)', large: true },
  { emoji: '🍗', bg: 'linear-gradient(135deg, #5A7A3A, #3D5A28)', large: false },
  { emoji: '🥘', bg: 'linear-gradient(135deg, #1E2E18, #0F1A0A)', large: false },
  { emoji: '🍛', bg: 'linear-gradient(135deg, #E03358, #C41E3A)', large: false },
  { emoji: '🥗', bg: 'linear-gradient(135deg, #7BA05A, #5A7A3A)', large: false },
  { emoji: '🍜', bg: 'linear-gradient(135deg, #8B2020, #5A1010)', large: false },
  { emoji: '🧁', bg: 'linear-gradient(135deg, #7B3A5A, #5A1E3A)', large: false },
]

// =============================================
// HOOKS
// =============================================

function useScrollAnimation() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

// =============================================
// COMPONENTS
// =============================================

function Navbar({ mobileOpen, setMobileOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('beranda')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    setMobileOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container">
        <div className="navbar-inner">
          <a className="navbar-logo" href="#beranda" onClick={() => scrollTo('#beranda')}>
            <div className="logo-icon">
              <img src={logoImg} alt="LaperpooL Logo" />
            </div>
            <div className="logo-text">
              <span className="logo-name">Laperp<span>oo</span>L</span>
              <span className="logo-tagline">Catering Harian Surabaya • Sidoarjo</span>
            </div>
          </a>

          <div className="navbar-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                className={activeSection === link.href.replace('#', '') ? 'active' : ''}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="navbar-cta">
            <a
              className="navbar-wa"
              href="https://wa.me/6281357808779?text=Halo%20LaperpooL%2C%20saya%20ingin%20pesan%20catering"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>💬</span>
              <span>Pesan Sekarang</span>
            </a>
          </div>

          <button
            className="menu-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span style={{ transform: mobileOpen ? 'rotate(45deg) translate(5px, 5px)' : '' }} />
            <span style={{ opacity: mobileOpen ? 0 : 1 }} />
            <span style={{ transform: mobileOpen ? 'rotate(-45deg) translate(5px, -5px)' : '' }} />
          </button>
        </div>
      </div>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
          >
            {link.label}
          </a>
        ))}
        <a
          className="mobile-nav-wa"
          href="https://wa.me/6281357808779?text=Halo%20LaperpooL%2C%20saya%20ingin%20pesan%20catering"
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 Pesan via WhatsApp
        </a>
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section id="beranda" className="hero">
      <div className="hero-bg">
        <img src={heroImg} alt="LaperpooL Catering" className="hero-bg-img" />
        <div className="hero-bg-overlay" />
      </div>
      <div className="hero-decoration hero-deco-1" />
      <div className="hero-decoration hero-deco-2" />

      <div className="hero-content">
        <div className="container">
          <div className="hero-container">
            <div className="hero-text">
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Catering Harian Surabaya & Sidoarjo
              </div>

              <h1 className="hero-title">
                Nikmati{' '}
                <span className="hero-title-highlight">Masakan Lezat</span>
                <br />
                Setiap Hari di{' '}
                <span className="hero-title-highlight">Meja Anda</span>
              </h1>

              <p className="hero-subtitle">
                LaperpooL menyajikan catering harian berkualitas dengan cita rasa masakan Indonesia yang autentik.
                Cocok untuk kantor, sekolah, pesantren, dan acara spesial Anda di Surabaya dan Sidoarjo.
              </p>

              <div className="hero-actions">
                <a
                  className="btn-primary"
                  href="https://wa.me/6281357808779?text=Halo%20LaperpooL%2C%20saya%20ingin%20pesan%20catering"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>💬</span>
                  <span>Pesan Sekarang</span>
                </a>
                <a
                  className="btn-outline"
                  href="#menu"
                  onClick={(e) => { e.preventDefault(); document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' }) }}
                >
                  <span>Lihat Menu</span>
                  <span>↓</span>
                </a>
              </div>

              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-value">500<span>+</span></div>
                  <div className="stat-label">Pelanggan Aktif</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">4<span>.9</span></div>
                  <div className="stat-label">Rating Google</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">3<span>th</span></div>
                  <div className="stat-label">Pengalaman</div>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-img-container">
                <img src={heroImg} alt="Menu Catering LaperpooL" />
                <div className="hero-img-badge">
                  <div className="hero-img-badge-icon">🏆</div>
                  <div className="hero-img-badge-text">
                    <strong>Catering Terpercaya</strong>
                    <small>Surabaya & Sidoarjo #1</small>
                  </div>
                </div>
              </div>

              <div className="hero-floating-card hero-card-1">
                <div className="hero-card-1-icon">📦</div>
                <div className="hero-card-1-text">
                  <strong>Min. 10 Box</strong>
                  <small>Bisa pesan satuan</small>
                </div>
              </div>

              <div className="hero-floating-card hero-card-2">
                <div className="rating-value">4.9</div>
                <div className="rating-stars">★★★★★</div>
                <div className="rating-label">Google Review</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <div className="scroll-indicator">
          <span>Scroll</span>
          <span className="scroll-arrow">↓</span>
        </div>
      </div>
    </section>
  )
}

function WhySection() {
  const ref = useScrollAnimation()
  return (
    <section id="keunggulan" className="section-why">
      <div className="container">
        <div className="section-header fade-in-up" ref={ref}>
          <div className="section-tag">⭐ Keunggulan Kami</div>
          <h2 className="section-title">Kenapa Pilih <span>LaperpooL</span>?</h2>
          <p className="section-subtitle">
            Kami berkomitmen menghadirkan pengalaman catering terbaik dengan layanan prima,
            makanan bergizi, dan harga yang tidak menguras kantong.
          </p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <FeatureCard key={i} feature={f} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({ feature, delay }) {
  const ref = useScrollAnimation()
  return (
    <div className={`feature-card fade-in-up delay-${Math.min(delay, 500)}`} ref={ref}>
      <div className="feature-icon">{feature.icon}</div>
      <h3 className="feature-title">{feature.title}</h3>
      <p className="feature-desc">{feature.desc}</p>
    </div>
  )
}

function MenuSection() {
  const [activeTab, setActiveTab] = useState('Semua')
  const headerRef = useScrollAnimation()

  const filtered = activeTab === 'Semua'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((m) => m.category === activeTab)

  return (
    <section id="menu" className="section-menu">
      <div className="container">
        <div className="section-header fade-in-up" ref={headerRef}>
          <div className="section-tag">🍽️ Menu Pilihan</div>
          <h2 className="section-title">Menu <span>Catering Kami</span></h2>
          <p className="section-subtitle">
            Beragam pilihan menu masakan Indonesia lezat, bergizi, dan higienis
            untuk memenuhi kebutuhan catering Anda setiap harinya.
          </p>
        </div>

        <div className="menu-tabs">
          {MENU_TABS.map((tab) => (
            <button
              key={tab}
              className={`menu-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filtered.map((item, i) => (
            <MenuCard key={item.name} item={item} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function MenuCard({ item, delay }) {
  const ref = useScrollAnimation()
  return (
    <div className={`menu-card fade-in-up delay-${Math.min(delay, 500)}`} ref={ref}>
      <div className="menu-card-img" style={{ background: item.bg }}>
        <span>{item.emoji}</span>
        {item.badge && <span className="menu-card-badge">{item.badge}</span>}
      </div>
      <div className="menu-card-body">
        <h3 className="menu-card-name">{item.name}</h3>
        <p className="menu-card-desc">{item.desc}</p>
        <div className="menu-card-footer">
          <div className="menu-card-price">
            {item.price} <small>/ box</small>
          </div>
          <a
            className="menu-card-order"
            href={`https://wa.me/6281357808779?text=Halo%20LaperpooL%2C%20saya%20ingin%20pesan%20${encodeURIComponent(item.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Pesan ${item.name}`}
          >
            +
          </a>
        </div>
      </div>
    </div>
  )
}

function PackagesSection() {
  const headerRef = useScrollAnimation()
  return (
    <section id="paket" className="section-packages">
      <div className="packages-bg-deco packages-bg-1" />
      <div className="packages-bg-deco packages-bg-2" />
      <div className="container">
        <div className="section-header fade-in-up" ref={headerRef}>
          <div className="section-tag">💼 Paket Langganan</div>
          <h2 className="section-title">Pilih Paket <span>Terbaik Anda</span></h2>
          <p className="section-subtitle">
            Hemat lebih banyak dengan berlangganan paket catering. Semakin lama berlangganan,
            semakin hemat harga per boxnya!
          </p>
        </div>
        <div className="packages-grid">
          {PACKAGES.map((pkg, i) => (
            <PackageCard key={i} pkg={pkg} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PackageCard({ pkg, delay }) {
  const ref = useScrollAnimation()
  return (
    <div className={`pkg-card ${pkg.popular ? 'popular' : ''} fade-in-up delay-${Math.min(delay, 500)}`} ref={ref}>
      {pkg.popular && <div className="pkg-popular-badge">✨ Terpopuler</div>}
      <div className="pkg-name">{pkg.name}</div>
      <div className="pkg-price">
        <sup>Rp </sup>{pkg.price}
      </div>
      <div className="pkg-period">{pkg.period}</div>
      <div className="pkg-divider" />
      <ul className="pkg-features">
        {pkg.features.map((f, i) => (
          <li key={i} className="pkg-feature">
            <span className="pkg-check">✓</span>
            {f}
          </li>
        ))}
      </ul>
      <a
        className={`pkg-btn ${pkg.popular ? 'pkg-btn-solid' : 'pkg-btn-outline'}`}
        href={`https://wa.me/6281357808779?text=Halo%2C%20saya%20mau%20pesan%20${encodeURIComponent(pkg.name)}%`}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
      >
        <span>💬</span> Pilih Paket Ini
      </a>
    </div>
  )
}

function TestimonialsSection() {
  const headerRef = useScrollAnimation()
  return (
    <section id="testimoni" className="section-testimonials">
      <div className="container">
        <div className="section-header fade-in-up" ref={headerRef}>
          <div className="section-tag">💬 Testimoni Pelanggan</div>
          <h2 className="section-title">Apa Kata <span>Pelanggan Kami</span>?</h2>
          <p className="section-subtitle">
            Kepuasan pelanggan adalah prioritas utama kami. Dengar langsung cerita dari mereka yang sudah merasakan enaknya LaperpooL.
          </p>
        </div>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} t={t} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({ t, delay }) {
  const ref = useScrollAnimation()
  return (
    <div className={`testimonial-card fade-in-up delay-${Math.min(delay, 500)}`} ref={ref}>
      <div className="testimonial-stars">{t.stars}</div>
      <p className="testimonial-text">"{t.text}"</p>
      <div className="testimonial-author">
        <div
          className="testimonial-avatar"
          style={{ background: t.color }}
        >
          {t.initial}
        </div>
        <div className="testimonial-author-info">
          <strong>{t.name}</strong>
          <span>{t.role}</span>
        </div>
      </div>
    </div>
  )
}

function GallerySection() {
  const ref = useScrollAnimation()
  return (
    <section id="galeri" className="section-gallery">
      <div className="container">
        <div className="section-header fade-in-up" ref={ref}>
          <div className="section-tag">📸 Galeri</div>
          <h2 className="section-title">Foto <span>Menu & Layanan</span></h2>
        </div>
        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`gallery-item ${item.large ? 'large' : ''}`}
              style={{ background: item.bg }}
            >
              {item.emoji}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const ref = useScrollAnimation()
  const [form, setForm] = useState({ nama: '', telepon: '', jenis: '', tanggal: '', jumlah: '', pesan: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Halo LaperpooL! 👋%0A%0A*Pemesanan Catering*%0ANama: ${form.nama}%0ATelepon: ${form.telepon}%0AJenis Paket: ${form.jenis}%0ATanggal Mulai: ${form.tanggal}%0AJumlah Pesanan: ${form.jumlah} box%0APesan Tambahan: ${form.pesan}`
    window.open(`https://wa.me/6281357808779?text=${msg}`, '_blank')
    setSent(true)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="kontak" className="section-contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-header fade-in-up" ref={ref}>
              <div className="section-tag">📍 Hubungi Kami</div>
              <h2 className="section-title">Yuk, <span>Pesan Sekarang!</span></h2>
              <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0 }}>
                Kami siap melayani Anda setiap hari. Hubungi kami melalui WhatsApp, telepon, atau kunjungi langsung warung kami.
              </p>
            </div>

            <div className="contact-detail-list">
              {[
                { icon: '📍', label: 'Alamat', content: 'Jl. Krembangan Bhakti No.56, Kemayoran, Kec. Krembangan, Surabaya, Jawa Timur 60271' },
                { icon: '📞', label: 'Telepon / WhatsApp', link: 'https://wa.me/6281357808779', linkText: '+62 813-5780-8779', content: null },
                { icon: '🕐', label: 'Jam Operasional', content: 'Senin – Sabtu: 06.00 – 20.00 WIB\nMinggu: 07.00 – 14.00 WIB' },
                { icon: '📧', label: 'Email', link: 'mailto:laperpool@gmail.com', linkText: 'laperpool@gmail.com', content: null },
              ].map((item, i) => (
                <div key={i} className="contact-detail">
                  <div className="contact-detail-icon">{item.icon}</div>
                  <div className="contact-detail-body">
                    <strong>{item.label}</strong>
                    {item.link
                      ? <a href={item.link}>{item.linkText}</a>
                      : <p style={{ whiteSpace: 'pre-line' }}>{item.content}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div>
              <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>
                Ikuti Kami
              </p>
              <div className="contact-socials">
                <a
                  className="social-link social-wa"
                  href="https://wa.me/6281357808779"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp LaperpooL"
                >
                  💬
                </a>
                <a
                  className="social-link social-ig"
                  href="https://instagram.com/laperpool_surabaya"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram LaperpooL"
                >
                  📸
                </a>
                <a
                  className="social-link social-fb"
                  href="https://facebook.com/laperpool"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook LaperpooL"
                >
                  👍
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <h3 className="contact-form-title">Form Pemesanan Catering</h3>
            <p className="contact-form-subtitle">Isi form di bawah, kami akan langsung menghubungi Anda via WhatsApp</p>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="f-nama">Nama Lengkap *</label>
                  <input id="f-nama" className="form-input" name="nama" type="text" placeholder="Nama Anda" required value={form.nama} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="f-telepon">No. WhatsApp *</label>
                  <input id="f-telepon" className="form-input" name="telepon" type="tel" placeholder="08xxxxxxxxxx" required value={form.telepon} onChange={handleChange} />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="f-jenis">Jenis Paket *</label>
                  <select id="f-jenis" className="form-select" name="jenis" required value={form.jenis} onChange={handleChange}>
                    <option value="">Pilih paket...</option>
                    <option value="Paket Harian">Paket Harian (Rp 25rb/box)</option>
                    <option value="Paket Mingguan">Paket Mingguan (Rp 22rb/box)</option>
                    <option value="Paket Bulanan">Paket Bulanan (Rp 20rb/box)</option>
                    <option value="Catering Acara">Catering Acara / Event</option>
                    <option value="Custom">Konsultasi Menu Custom</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="f-tanggal">Tanggal Mulai</label>
                  <input id="f-tanggal" className="form-input" name="tanggal" type="date" value={form.tanggal} onChange={handleChange} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-jumlah">Jumlah Box / Porsi *</label>
                <input id="f-jumlah" className="form-input" name="jumlah" type="number" min="1" placeholder="Contoh: 50" required value={form.jumlah} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-pesan">Catatan / Permintaan Khusus</label>
                <textarea id="f-pesan" className="form-textarea" name="pesan" placeholder="Alergi makanan, menu preferensi, lokasi pengiriman, dll." value={form.pesan} onChange={handleChange} />
              </div>

              <button type="submit" className="form-submit">
                {sent ? '✅ Dikirim ke WhatsApp!' : <><span>💬</span> Kirim via WhatsApp</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

function MapSection() {
  return (
    <section className="section-map" aria-label="Lokasi LaperpooL">
      <div className="map-placeholder">
        <div className="map-pin">
          <div className="map-pin-icon">📍</div>
          <div className="map-pin-info">
            <strong>🍱 Warung Makan LaperpooL</strong>
            <small>Jl. Krembangan Bhakti No.56, Kemayoran, Kec. Krembangan, Surabaya 60271</small>
            <br />
            <a
              className="map-cta"
              href="https://www.google.com/maps/search/Jl.+Krembangan+Bhakti+No.56+Surabaya"
              target="_blank"
              rel="noopener noreferrer"
            >
              🗺️ Buka di Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <div className="logo-icon" style={{ width: '48px', height: '48px' }}>
                <img src={logoImg} alt="LaperpooL Logo" />
              </div>
              <span className="logo-name" style={{ color: 'white', fontSize: '1.6rem', fontWeight: 800 }}>
                Laperp<span style={{ color: 'var(--accent-light)' }}>oo</span>L
              </span>
            </div>
            <p className="footer-desc">
              Warung Makan & Catering Harian terpercaya untuk Surabaya dan Sidoarjo. Menyajikan masakan Indonesia lezat,
              bergizi, dan higienis setiap hari dengan harga yang terjangkau.
            </p>
            <div className="contact-socials">
              <a className="social-link social-wa" href="https://wa.me/6281357808779" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">💬</a>
              <a className="social-link social-ig" href="https://instagram.com/laperpool_surabaya" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📸</a>
              <a className="social-link social-fb" href="https://facebook.com/laperpool" target="_blank" rel="noopener noreferrer" aria-label="Facebook">👍</a>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Navigasi</div>
            <ul className="footer-links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href.replace('#', '')) }}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Menu Populer</div>
            <ul className="footer-links">
              {['Nasi Box Rendang', 'Nasi Box Ayam Bakar', 'Paket Makan Siang', 'Paket Diet Sehat', 'Snack Box'].map((m) => (
                <li key={m}><a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo('menu') }}>{m}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Kontak</div>
            {[
              { icon: '📍', text: 'Jl. Krembangan Bhakti No.56, Surabaya 60271' },
              { icon: '📞', text: '+62 813-5780-8779' },
              { icon: '📧', text: 'laperpool@gmail.com' },
              { icon: '🕐', text: 'Sen–Sab: 06.00–20.00 WIB' },
            ].map((c, i) => (
              <div key={i} className="footer-contact-item">
                <span className="footer-contact-icon">{c.icon}</span>
                <span>{c.text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2025 <span>LaperpooL</span>. Semua hak dilindungi. Warung Makan & Catering Harian Surabaya – Sidoarjo.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Kebijakan Privasi</a>
            <a href="#">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FloatingWA() {
  return (
    <a
      className="float-wa"
      href="https://wa.me/6281357808779?text=Halo%20LaperpooL%2C%20saya%20ingin%20bertanya%20soal%20catering"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp LaperpooL"
      id="float-wa-btn"
    >
      <span className="float-wa-icon">💬</span>
      <span className="float-wa-text">Chat WhatsApp</span>
    </a>
  )
}

// =============================================
// MAIN APP
// =============================================

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <Navbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <main>
        <HeroSection />
        <WhySection />
        <MenuSection />
        <PackagesSection />
        <TestimonialsSection />
        <GallerySection />
        <ContactSection />
        <MapSection />
      </main>
      <Footer />
      <FloatingWA />
    </>
  )
}

export default App
