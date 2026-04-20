import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../services/api'
import { useEffect } from 'react'

export default function Home({ addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả')
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
const [loading, setLoading] = useState(true)
const categories = ['Tất cả', 'Giày thể thao', 'Giày công sở', 'Giày cao gót', 'Dép']
useEffect(() => {
  getProducts().then(data => {
    console.log('Data từ API:', data) // ← xem data trả về gì
    setProducts(Array.isArray(data) ? data : [])
    setLoading(false)
  }).catch(err => {
    console.error('Lỗi:', err)
    setLoading(false)
  })
}, [])
const filtered = selectedCategory === 'Tất cả'
  ? products.slice(0, 8)
  : products.filter(s => s.category_name === selectedCategory)
  return (
    <div>
      {/* Hero Banner */}
      <div style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 50%, #16213e 100%)',
        color: '#fff',
        padding: '120px 80px',
        overflow: 'hidden',
        minHeight: '520px',
        display: 'flex',
        alignItems: 'center'
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: '-100px', right: '-100px',
          width: '500px', height: '500px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.03)', pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute', bottom: '-150px', left: '30%',
          width: '400px', height: '400px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.02)', pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '600px', position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '30px',
            padding: '6px 18px',
            fontSize: '11px',
            letterSpacing: '3px',
            color: '#ccc',
            marginBottom: '24px'
          }}>
            ✨ BỘ SƯU TẬP MỚI 2025
          </div>

          <h1 style={{
            fontSize: '64px',
            fontWeight: '800',
            lineHeight: 1.1,
            marginBottom: '20px',
            letterSpacing: '-2px',
            fontFamily: 'Playfair Display, serif'
          }}>
            Bước đi<br />
            <span style={{ color: '#d4af37' }}>tự tin</span>
          </h1>

          <p style={{
            fontSize: '16px',
            color: '#aaa',
            marginBottom: '40px',
            lineHeight: 1.8,
            maxWidth: '440px'
          }}>
            Giày dép chính hãng từ các thương hiệu hàng đầu thế giới.
            Đúng size — Giao nhanh — Đổi trả dễ dàng.
          </p>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('/products')} style={{
              background: '#d4af37',
              color: '#111',
              border: 'none',
              borderRadius: '30px',
              padding: '14px 36px',
              fontSize: '14px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(212,175,55,0.4)'
            }}>
              Khám phá ngay →
            </button>
            <button onClick={() => navigate('/products')} style={{
              background: 'transparent',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '30px',
              padding: '14px 36px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
            }}>
              Xem lookbook
            </button>
          </div>
        </div>

        {/* Floating badge */}
        <div style={{
          position: 'absolute', right: '80px', top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex', flexDirection: 'column', gap: '16px'
        }}>
          {[
            { number: '500+', label: 'Sản phẩm' },
            { number: '50+', label: 'Thương hiệu' },
            { number: '10K+', label: 'Khách hàng' },
          ].map(item => (
            <div key={item.label} style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '16px',
              padding: '16px 24px',
              textAlign: 'center',
              minWidth: '120px'
            }}>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#d4af37' }}>{item.number}</div>
              <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Brands strip */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #f0f0f0',
        padding: '20px 40px',
        display: 'flex',
        justifyContent: 'center',
        gap: '48px',
        alignItems: 'center'
      }}>
        {['NIKE', 'ADIDAS', "BITI'S", 'CLARKS', 'ZARA', 'ECCO', 'HAVAIANAS'].map(brand => (
          <span key={brand} style={{
            fontSize: '12px',
            fontWeight: '700',
            color: '#ccc',
            letterSpacing: '2px',
            cursor: 'pointer',
            transition: 'color 0.2s'
          }}
            onMouseEnter={e => e.target.style.color = '#111'}
            onMouseLeave={e => e.target.style.color = '#ccc'}
          >
            {brand}
          </span>
        ))}
      </div>

      {/* Sản phẩm nổi bật */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
          <div>
            <p style={{ fontSize: '11px', letterSpacing: '3px', color: '#999', marginBottom: '8px' }}>
              FEATURED COLLECTION
            </p>
            <h2 style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-1px' }}>
              Sản phẩm nổi bật
            </h2>
          </div>
          <button onClick={() => navigate('/products')} style={{
            background: 'none', border: 'none',
            fontSize: '13px', color: '#666',
            cursor: 'pointer', fontWeight: '500',
            textDecoration: 'underline'
          }}>
            Xem tất cả →
          </button>
        </div>

        {/* Bộ lọc */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} style={{
              padding: '8px 20px',
              borderRadius: '30px',
              border: selectedCategory === cat ? '1.5px solid #111' : '1.5px solid #e8e8e8',
              background: selectedCategory === cat ? '#111' : '#fff',
              color: selectedCategory === cat ? '#fff' : '#666',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500',
              boxShadow: selectedCategory === cat ? '0 4px 12px rgba(0,0,0,0.15)' : 'none'
            }}>
              {cat}
            </button>
          ))}
        </div>

{loading ? (
  <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
    <p style={{ fontSize: '32px' }}>👟</p>
    <p>Đang tải sản phẩm...</p>
  </div>
) : (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
    gap: '28px'
  }}>
    {filtered.map(shoe => (
      <ProductCard key={shoe.id} product={shoe} onAddToCart={addToCart} />
    ))}
  </div>
)}
      </div>

      {/* Banner giữa */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)',
        padding: '80px 40px',
        textAlign: 'center',
        color: '#fff'
      }}>
        <p style={{ fontSize: '11px', letterSpacing: '4px', color: '#888', marginBottom: '16px' }}>
          SIZE GUIDE
        </p>
        <h2 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '16px', fontFamily: 'Playfair Display, serif' }}>
          Không biết size? Đừng lo! 📏
        </h2>
        <p style={{ color: '#888', fontSize: '15px', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
          Công cụ đo size thông minh giúp bạn chọn đúng size ngay lần đầu tiên.
          Giảm 90% tỷ lệ đổi trả hàng.
        </p>
        <button style={{
          background: '#d4af37',
          color: '#111',
          border: 'none',
          borderRadius: '30px',
          padding: '14px 36px',
          fontSize: '14px',
          fontWeight: '700',
          cursor: 'pointer'
        }}>
          Dùng Size Guide miễn phí
        </button>
      </div>

      {/* Features */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '80px 20px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '32px'
      }}>
        {[
          { icon: '🚀', title: 'Giao hàng nhanh', desc: 'Giao trong 24h tại TP.HCM & Hà Nội' },
          { icon: '↩️', title: 'Đổi trả 30 ngày', desc: 'Không vừa size? Đổi miễn phí' },
          { icon: '✅', title: 'Hàng chính hãng 100%', desc: 'Cam kết xác thực từ thương hiệu' },
          { icon: '🔒', title: 'Thanh toán an toàn', desc: 'Bảo mật SSL 256-bit' },
        ].map(item => (
          <div key={item.title} style={{
            textAlign: 'center',
            padding: '32px 24px',
            borderRadius: '16px',
            background: '#fff',
            boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
            transition: 'transform 0.3s'
          }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ fontSize: '36px', marginBottom: '12px' }}>{item.icon}</div>
            <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '8px', fontFamily: 'Inter, sans-serif' }}>
              {item.title}
            </h3>
            <p style={{ fontSize: '13px', color: '#888', lineHeight: 1.6 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}