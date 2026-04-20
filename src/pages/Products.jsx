import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { mockShoes, categories } from '../data/mockData'

export default function Products({ addToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả')
  const [selectedSize, setSelectedSize] = useState(null)
  const [sortBy, setSortBy] = useState('default')

  const allSizes = [36, 37, 38, 39, 40, 41, 42, 43]

  let filtered = selectedCategory === 'Tất cả'
    ? mockShoes
    : mockShoes.filter(s => s.category === selectedCategory)

  if (selectedSize) {
    filtered = filtered.filter(s => s.sizes.includes(selectedSize))
  }

  if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px' }}>

      {/* Tiêu đề */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px' }}>
          Tất cả sản phẩm
        </h1>
        <p style={{ color: '#888', fontSize: '14px' }}>
          Tìm thấy {filtered.length} sản phẩm
        </p>
      </div>

      <div style={{ display: 'flex', gap: '32px' }}>

        {/* Sidebar bộ lọc */}
        <div style={{ width: '220px', flexShrink: 0 }}>

          {/* Lọc danh mục */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '2px', marginBottom: '14px', color: '#111' }}>
              DANH MỤC
            </h3>
            {categories.map(cat => (
              <div key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '8px 12px', borderRadius: '8px',
                  cursor: 'pointer', fontSize: '14px',
                  background: selectedCategory === cat ? '#111' : 'transparent',
                  color: selectedCategory === cat ? '#fff' : '#444',
                  marginBottom: '4px', fontWeight: selectedCategory === cat ? '600' : '400'
                }}>
                {cat}
              </div>
            ))}
          </div>

          {/* Lọc size */}
          <div style={{ marginBottom: '32px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '2px', marginBottom: '14px' }}>
              SIZE
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {allSizes.map(size => (
                <button key={size}
                  onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                  style={{
                    width: '40px', height: '40px', borderRadius: '8px',
                    border: selectedSize === size ? '2px solid #111' : '1px solid #ddd',
                    background: selectedSize === size ? '#111' : '#fff',
                    color: selectedSize === size ? '#fff' : '#111',
                    cursor: 'pointer', fontSize: '13px', fontWeight: '500'
                  }}>
                  {size}
                </button>
              ))}
            </div>
            {selectedSize && (
              <button onClick={() => setSelectedSize(null)} style={{
                marginTop: '10px', fontSize: '12px', color: '#888',
                background: 'none', border: 'none', cursor: 'pointer'
              }}>
                ✕ Xóa bộ lọc size
              </button>
            )}
          </div>

          {/* Sắp xếp */}
          <div>
            <h3 style={{ fontSize: '13px', fontWeight: '700', letterSpacing: '2px', marginBottom: '14px' }}>
              SẮP XẾP
            </h3>
            {[
              { value: 'default', label: 'Mặc định' },
              { value: 'price-asc', label: 'Giá thấp → cao' },
              { value: 'price-desc', label: 'Giá cao → thấp' },
            ].map(opt => (
              <div key={opt.value}
                onClick={() => setSortBy(opt.value)}
                style={{
                  padding: '8px 12px', borderRadius: '8px',
                  cursor: 'pointer', fontSize: '14px',
                  background: sortBy === opt.value ? '#111' : 'transparent',
                  color: sortBy === opt.value ? '#fff' : '#444',
                  marginBottom: '4px'
                }}>
                {opt.label}
              </div>
            ))}
          </div>
        </div>

        {/* Grid sản phẩm */}
        <div style={{ flex: 1 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#888' }}>
              <p style={{ fontSize: '48px' }}>👟</p>
              <p style={{ fontSize: '16px', marginTop: '16px' }}>Không tìm thấy sản phẩm phù hợp</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '20px'
            }}>
              {filtered.map(shoe => (
                <ProductCard key={shoe.id} product={shoe} onAddToCart={addToCart} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}