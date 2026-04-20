import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar({ cartQty = 0 }) {
  const location = useLocation()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const topMenus = [
    { label: '🆕 Hàng mới về', path: '/products?filter=new' },
    { label: '⭐ Độc quyền', path: '/products?filter=exclusive' },
    { label: '👨 Nam', path: '/products?gender=nam' },
    { label: '👩 Nữ', path: '/products?gender=nu' },
    { label: '👶 Trẻ em', path: '/products?gender=treEm' },
    { label: '🏷️ Thương hiệu', path: '/products?filter=brand' },
    { label: '🔥 Sale', path: '/products?filter=sale' },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) navigate(`/products?search=${search}`)
  }

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100 }}>

      {/* Top bar */}
      <div style={{
        background: '#111', color: '#fff',
        padding: '8px 40px',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', fontSize: '12px'
      }}>
        <span>🚚 Miễn phí vận chuyển đơn từ 500K</span>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link to="/login" style={{ color: '#ccc', textDecoration: 'none' }}>Đăng nhập</Link>
          <Link to="/login" style={{ color: '#ccc', textDecoration: 'none' }}>Đăng ký</Link>
          <Link to="/admin" style={{ color: '#f6ad55', textDecoration: 'none' }}>⚙️ Admin</Link>
        </div>
      </div>

      {/* Main navbar */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #f0f0f0',
        padding: '14px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', color: '#111', flexShrink: 0 }}>
          <div style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '-0.5px' }}>
            👟 SHOE STORE
          </div>
          <div style={{ fontSize: '9px', letterSpacing: '3px', color: '#999' }}>
            PREMIUM FOOTWEAR
          </div>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} style={{
          display: 'flex', alignItems: 'center',
          background: '#f5f5f5', borderRadius: '30px',
          padding: '10px 20px', gap: '10px',
          width: '380px', border: '1.5px solid transparent',
          transition: 'border 0.2s'
        }}
          onFocus={e => e.currentTarget.style.border = '1.5px solid #111'}
          onBlur={e => e.currentTarget.style.border = '1.5px solid transparent'}
        >
          <span style={{ fontSize: '16px' }}>🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm kiếm giày, thương hiệu..."
            style={{
              border: 'none', background: 'none',
              outline: 'none', fontSize: '14px',
              width: '100%', color: '#111'
            }}
          />
          {search && (
            <button type="button" onClick={() => setSearch('')} style={{
              background: 'none', border: 'none',
              cursor: 'pointer', color: '#999', fontSize: '16px'
            }}>✕</button>
          )}
        </form>

        {/* Cart */}
        <Link to="/cart" style={{ textDecoration: 'none' }}>
          <button style={{
            background: '#111', color: '#fff', border: 'none',
            borderRadius: '30px', padding: '10px 22px',
            cursor: 'pointer', fontSize: '13px', fontWeight: '600',
            display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
            🛒 Giỏ hàng
            {cartQty > 0 && (
              <span style={{
                background: '#e53e3e', color: '#fff',
                borderRadius: '50%', width: '20px', height: '20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '11px', fontWeight: '700'
              }}>{cartQty}</span>
            )}
          </button>
        </Link>
      </div>

      {/* Category menu */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #f0f0f0',
        padding: '0 40px',
        display: 'flex', gap: '4px',
        overflowX: 'auto'
      }}>
        {topMenus.map(item => (
          <Link
            key={item.path}
            to={item.path}
            style={{
              padding: '12px 16px',
              fontSize: '13px', fontWeight: '500',
              color: location.search === item.path.split('?')[1] ? '#111' : '#555',
              textDecoration: 'none', whiteSpace: 'nowrap',
              borderBottom: location.pathname + location.search === item.path
                ? '2px solid #111' : '2px solid transparent',
              transition: 'all 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.color = '#111'}
            onMouseLeave={e => e.currentTarget.style.color = '#555'}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  )
}