import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function ProductCard({ product, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(null)
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: '16px',
        overflow: 'hidden',
        background: '#fff',
        boxShadow: hovered ? '0 16px 48px rgba(0,0,0,0.14)' : '0 2px 12px rgba(0,0,0,0.06)',
        transition: 'all 0.3s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        cursor: 'pointer'
      }}
    >
      {/* Ảnh */}
      <div
        onClick={() => navigate(`/product/${product.id}`)}
        style={{
          position: 'relative',
          background: '#f8f8f8',
          overflow: 'hidden',
          aspectRatio: '1'
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
            transform: hovered ? 'scale(1.05)' : 'scale(1)'
          }}
        />

        {/* Overlay khi hover */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0,0,0,0.15)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{
            background: '#fff',
            color: '#111',
            padding: '8px 20px',
            borderRadius: '30px',
            fontSize: '12px',
            fontWeight: '700'
          }}>
            Xem chi tiết
          </span>
        </div>

        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {product.isNew && (
            <span style={{
              background: '#111', color: '#fff',
              fontSize: '10px', fontWeight: '700',
              padding: '4px 10px', borderRadius: '20px', letterSpacing: '1px'
            }}>NEW</span>
          )}
          {discount && (
            <span style={{
              background: '#e53e3e', color: '#fff',
              fontSize: '10px', fontWeight: '700',
              padding: '4px 10px', borderRadius: '20px'
            }}>-{discount}%</span>
          )}
        </div>
      </div>

      {/* Nội dung */}
      <div style={{ padding: '18px' }}>
        <p style={{
          fontSize: '10px', color: '#999',
          textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '4px'
        }}>
          {product.brand}
        </p>
        <h3
          onClick={() => navigate(`/product/${product.id}`)}
          style={{
            fontSize: '15px', fontWeight: '600',
            marginBottom: '14px', color: '#111',
            fontFamily: 'Inter, sans-serif',
            lineHeight: 1.3
          }}
        >
          {product.name}
        </h3>

        {/* Size */}
        <p style={{ fontSize: '10px', color: '#aaa', marginBottom: '8px', letterSpacing: '1px' }}>
          CHỌN SIZE
        </p>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
  {product.sizes.map(size => {
  const stock = product.inventory?.[size] ?? 99
  return (
    <div key={size} style={{ textAlign: 'center' }}>
      <button
        onClick={() => stock > 0 && setSelectedSize(size)}
        disabled={stock === 0}
        style={{
          width: '36px', height: '36px',
          border: selectedSize === size ? '2px solid #111' : '1px solid #e8e8e8',
          borderRadius: '8px',
          background: stock === 0 ? '#f5f5f5' : selectedSize === size ? '#111' : '#fff',
          color: stock === 0 ? '#ccc' : selectedSize === size ? '#fff' : '#111',
          cursor: stock === 0 ? 'not-allowed' : 'pointer',
          fontSize: '12px',
          fontWeight: selectedSize === size ? '700' : '400',
          textDecoration: stock === 0 ? 'line-through' : 'none'
        }}
      >
        {size}
      </button>
      {stock > 0 && stock <= 3 && (
        <div style={{ fontSize: '9px', color: '#e53e3e', marginTop: '2px', fontWeight: '600' }}>
          Còn {stock}
        </div>
      )}
    </div>
  )
})}
        </div>

        {/* Giá + Nút */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '17px', fontWeight: '800', color: '#111' }}>
              {product.price.toLocaleString()}đ
            </div>
            {product.oldPrice && (
              <div style={{ fontSize: '12px', color: '#bbb', textDecoration: 'line-through' }}>
                {product.oldPrice.toLocaleString()}đ
              </div>
            )}
          </div>
          <button
            onClick={() => {
              if (!selectedSize) { alert('Vui lòng chọn size!'); return }
              onAddToCart({ ...product, selectedSize })
            }}
            style={{
              background: '#111', color: '#fff',
              border: 'none', borderRadius: '30px',
              padding: '10px 18px',
              cursor: 'pointer', fontSize: '12px', fontWeight: '600',
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}
          >
            + Giỏ
          </button>
        </div>
      </div>
    </div>
  )
}