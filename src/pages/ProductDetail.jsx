import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockShoes, sizeCharts } from '../data/mockData'
export default function ProductDetail({ addToCart }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = mockShoes.find(s => s.id === parseInt(id))
  const [selectedSize, setSelectedSize] = useState(null)
const [activeImg, setActiveImg] = useState(0)
const [zoomed, setZoomed] = useState(false)
const [showSizeChart, setShowSizeChart] = useState(false)
const [footLength, setFootLength] = useState('')
const [suggestedSize, setSuggestedSize] = useState(null)
  const [qty, setQty] = useState(1)
  const sizeChart = sizeCharts[product?.brand] || {}

const suggestSize = () => {
  const len = parseFloat(footLength)
  if (!len) return
  const entries = Object.entries(sizeChart)
  const match = entries.find(([, cm]) => cm >= len)
  setSuggestedSize(match ? match[0] : entries[entries.length - 1]?.[0])
}
  if (!product) return <div style={{ textAlign: 'center', padding: '80px' }}>Không tìm thấy sản phẩm</div>

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>

      {/* Breadcrumb */}
      <div style={{ fontSize: '13px', color: '#888', marginBottom: '24px' }}>
        <span onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Trang chủ</span>
        <span style={{ margin: '0 8px' }}>›</span>
        <span onClick={() => navigate('/products')} style={{ cursor: 'pointer' }}>Sản phẩm</span>
        <span style={{ margin: '0 8px' }}>›</span>
        <span style={{ color: '#111', fontWeight: '500' }}>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>

        {/* Ảnh */}
     {/* Album ảnh */}
<div>
  {/* Ảnh chính + Zoom */}
  <div
    onClick={() => setZoomed(!zoomed)}
    style={{
      position: 'relative', borderRadius: '16px',
      overflow: 'hidden', background: '#f8f8f8',
      cursor: zoomed ? 'zoom-out' : 'zoom-in',
      aspectRatio: '1', border: '1px solid #f0f0f0'
    }}
  >
    <img
      src={product.images?.[activeImg] || product.image}
      alt={product.name}
      style={{
        width: '100%', height: '100%', objectFit: 'cover',
        transition: 'transform 0.3s',
        transform: zoomed ? 'scale(1.5)' : 'scale(1)'
      }}
    />
    <div style={{
      position: 'absolute', bottom: '12px', right: '12px',
      background: 'rgba(0,0,0,0.5)', color: '#fff',
      borderRadius: '6px', padding: '4px 10px', fontSize: '11px'
    }}>
      🔍 {zoomed ? 'Thu nhỏ' : 'Phóng to'}
    </div>
    {discount && (
      <span style={{
        position: 'absolute', top: '12px', right: '12px',
        background: '#e53e3e', color: '#fff',
        padding: '4px 12px', borderRadius: '20px',
        fontSize: '12px', fontWeight: '700'
      }}>-{discount}%</span>
    )}
  </div>

  {/* Thumbnail */}
  {product.images && (
    <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
      {product.images.map((img, i) => (
        <div
          key={i}
          onClick={() => { setActiveImg(i); setZoomed(false) }}
          style={{
            width: '72px', height: '72px', borderRadius: '10px',
            overflow: 'hidden', cursor: 'pointer', flexShrink: 0,
            border: activeImg === i ? '2px solid #111' : '2px solid transparent',
            background: '#f5f5f5'
          }}
        >
          <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ))}
    </div>
  )}
</div>

        {/* Thông tin */}
        <div>
          <p style={{ fontSize: '11px', letterSpacing: '3px', color: '#999', marginBottom: '8px' }}>
            {product.brand.toUpperCase()}
          </p>
          <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '16px', lineHeight: 1.3 }}>
            {product.name}
          </h1>

          {/* Giá */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <span style={{ fontSize: '28px', fontWeight: '800', color: '#111' }}>
              {product.price.toLocaleString()}đ
            </span>
            {product.oldPrice && (
              <span style={{ fontSize: '18px', color: '#aaa', textDecoration: 'line-through' }}>
                {product.oldPrice.toLocaleString()}đ
              </span>
            )}
          </div>

          {/* Mô tả */}
          <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '24px', fontSize: '14px' }}>
            {product.description}
          </p>

          {/* Thông tin thêm */}
          <div style={{ background: '#f9f9f9', borderRadius: '10px', padding: '16px', marginBottom: '24px' }}>
            {[
              { label: 'Danh mục', value: product.category },
              { label: 'Chất liệu', value: product.material },
              { label: 'Kiểu dáng', value: product.style },
            ].map(info => (
              <div key={info.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '13px', borderBottom: '1px solid #eee' }}>
                <span style={{ color: '#888' }}>{info.label}</span>
                <span style={{ fontWeight: '600' }}>{info.value}</span>
              </div>
            ))}
          </div>

          {/* Chọn size */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
  <p style={{ fontSize: '13px', fontWeight: '600' }}>Chọn size:</p>
  <button
    onClick={() => setShowSizeChart(!showSizeChart)}
    style={{
      background: 'none', border: 'none',
      fontSize: '12px', color: '#666',
      cursor: 'pointer', textDecoration: 'underline'
    }}
  >
    📏 Hướng dẫn chọn size
  </button>
</div>

{/* Size chart popup */}
{showSizeChart && (
  <div style={{
    background: '#f9f9f9', borderRadius: '12px',
    padding: '16px', marginBottom: '16px',
    border: '1px solid #eee'
  }}>
    <p style={{ fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>
      📏 Bảng size {product.brand}
    </p>

    {/* Công cụ đo */}
    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
      <input
        value={footLength}
        onChange={e => setFootLength(e.target.value)}
        placeholder="Nhập chiều dài chân (cm)"
        style={{
          flex: 1, padding: '8px 12px',
          border: '1px solid #ddd', borderRadius: '8px',
          fontSize: '13px', outline: 'none'
        }}
      />
      <button onClick={suggestSize} style={{
        background: '#111', color: '#fff',
        border: 'none', borderRadius: '8px',
        padding: '8px 14px', fontSize: '12px',
        cursor: 'pointer', fontWeight: '600'
      }}>
        Gợi ý
      </button>
    </div>

    {/* Kết quả gợi ý */}
    {suggestedSize && (
      <div style={{
        background: '#ebf8ff', border: '1px solid #bee3f8',
        borderRadius: '8px', padding: '10px 14px',
        fontSize: '13px', color: '#2b6cb0', marginBottom: '12px'
      }}>
        ✅ Bạn nên chọn <strong>Size {suggestedSize}</strong> cho {product.brand}
      </div>
    )}

    {/* Bảng size */}
    <table style={{ width: '100%', fontSize: '12px', borderCollapse: 'collapse' }}>
      <thead>
        <tr style={{ background: '#111', color: '#fff' }}>
          <th style={{ padding: '6px 10px', textAlign: 'center' }}>Size EU</th>
          <th style={{ padding: '6px 10px', textAlign: 'center' }}>Dài chân (cm)</th>
          <th style={{ padding: '6px 10px', textAlign: 'center' }}>Tồn kho</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(sizeChart).map(([size, cm], i) => (
          <tr key={size} style={{ background: i % 2 === 0 ? '#fff' : '#f9f9f9' }}>
            <td style={{ padding: '6px 10px', textAlign: 'center', fontWeight: '600' }}>{size}</td>
            <td style={{ padding: '6px 10px', textAlign: 'center' }}>{cm} cm</td>
            <td style={{ padding: '6px 10px', textAlign: 'center' }}>
              <span style={{
                color: (product.inventory?.[size] || 0) === 0 ? '#e53e3e' : '#48bb78',
                fontWeight: '600'
              }}>
                {(product.inventory?.[size] || 0) === 0 ? 'Hết hàng' : `Còn ${product.inventory[size]} đôi`}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
              <a href="#" style={{ fontSize: '12px', color: '#888' }}>📏 Hướng dẫn chọn size</a>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {product.sizes.map(size => (
                <button key={size} onClick={() => setSelectedSize(size)} style={{
                  width: '48px', height: '48px', borderRadius: '8px',
                  border: selectedSize === size ? '2px solid #111' : '1px solid #ddd',
                  background: selectedSize === size ? '#111' : '#fff',
                  color: selectedSize === size ? '#fff' : '#111',
                  cursor: 'pointer', fontSize: '14px', fontWeight: '600'
                }}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Số lượng */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <p style={{ fontSize: '13px', fontWeight: '600' }}>Số lượng:</p>
            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{
                width: '36px', height: '36px', border: 'none',
                background: '#f5f5f5', cursor: 'pointer', fontSize: '16px'
              }}>−</button>
              <span style={{ width: '40px', textAlign: 'center', fontWeight: '600' }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{
                width: '36px', height: '36px', border: 'none',
                background: '#f5f5f5', cursor: 'pointer', fontSize: '16px'
              }}>+</button>
            </div>
          </div>

          {/* Nút thêm giỏ hàng */}
          <button onClick={() => {
            if (!selectedSize) { alert('Vui lòng chọn size!'); return }
            for (let i = 0; i < qty; i++) addToCart({ ...product, selectedSize })
            alert('Đã thêm vào giỏ hàng!')
          }} style={{
            width: '100%', background: '#111', color: '#fff',
            border: 'none', borderRadius: '12px', padding: '16px',
            fontSize: '15px', fontWeight: '700', cursor: 'pointer', marginBottom: '12px'
          }}>
            🛒 Thêm vào giỏ hàng
          </button>

          <button onClick={() => navigate('/cart')} style={{
            width: '100%', background: '#fff', color: '#111',
            border: '2px solid #111', borderRadius: '12px', padding: '14px',
            fontSize: '15px', fontWeight: '700', cursor: 'pointer'
          }}>
            Mua ngay
          </button>
        </div>
      </div>
    </div>
  )
}