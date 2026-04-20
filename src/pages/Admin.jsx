import { useState } from 'react'
import { mockShoes } from '../data/mockData'

export default function Admin() {
  const [products, setProducts] = useState(mockShoes)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', brand: '', category: '', price: '', sizes: '' })
  const [activeTab, setActiveTab] = useState('products')

  const handleAdd = () => {
    if (!form.name || !form.price) { alert('Vui lòng điền đầy đủ!'); return }
    const newProduct = {
      id: products.length + 1,
      ...form,
      price: parseInt(form.price),
      sizes: form.sizes.split(',').map(s => parseInt(s.trim())),
      image: `https://placehold.co/400x400?text=${form.brand}`,
      isNew: true, oldPrice: null
    }
    setProducts([...products, newProduct])
    setForm({ name: '', brand: '', category: '', price: '', sizes: '' })
    setShowForm(false)
  }

  const handleDelete = (id) => {
    if (window.confirm('Xóa sản phẩm này?'))
      setProducts(products.filter(p => p.id !== id))
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f5f5' }}>

      {/* Sidebar */}
      <div style={{ width: '220px', background: '#111', color: '#fff', padding: '24px 0', flexShrink: 0 }}>
        <div style={{ padding: '0 20px 24px', borderBottom: '1px solid #333' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '800' }}>👟 Admin Panel</h2>
        </div>
        {[
          { key: 'products', label: '📦 Sản phẩm' },
          { key: 'orders', label: '🧾 Đơn hàng' },
          { key: 'inventory', label: '🏪 Kho hàng' },
          { key: 'reports', label: '📊 Báo cáo' },
        ].map(tab => (
          <div key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
            padding: '12px 20px', cursor: 'pointer', fontSize: '14px',
            background: activeTab === tab.key ? '#333' : 'transparent',
            borderLeft: activeTab === tab.key ? '3px solid #fff' : '3px solid transparent'
          }}>
            {tab.label}
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: '32px' }}>

        {/* Thống kê */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
          {[
            { label: 'Tổng sản phẩm', value: products.length, icon: '📦' },
            { label: 'Đơn hàng hôm nay', value: 12, icon: '🧾' },
            { label: 'Doanh thu tháng', value: '45.2M đ', icon: '💰' },
            { label: 'Khách hàng mới', value: 38, icon: '👥' },
          ].map(stat => (
            <div key={stat.label} style={{
              background: '#fff', borderRadius: '12px',
              padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
            }}>
              <p style={{ fontSize: '24px', marginBottom: '8px' }}>{stat.icon}</p>
              <p style={{ fontSize: '22px', fontWeight: '800', color: '#111' }}>{stat.value}</p>
              <p style={{ fontSize: '12px', color: '#888' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Bảng sản phẩm */}
        {activeTab === 'products' && (
          <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700' }}>Quản lý sản phẩm</h2>
              <button onClick={() => setShowForm(!showForm)} style={{
                background: '#111', color: '#fff', border: 'none',
                borderRadius: '8px', padding: '10px 18px',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer'
              }}>
                + Thêm sản phẩm
              </button>
            </div>

            {/* Form thêm */}
            {showForm && (
              <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '16px' }}>Thêm sản phẩm mới</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {[
                    { key: 'name', label: 'Tên sản phẩm', placeholder: 'Nike Air Max...' },
                    { key: 'brand', label: 'Thương hiệu', placeholder: 'Nike' },
                    { key: 'category', label: 'Danh mục', placeholder: 'Giày thể thao' },
                    { key: 'price', label: 'Giá (đ)', placeholder: '2800000' },
                    { key: 'sizes', label: 'Sizes (cách nhau bằng dấu phẩy)', placeholder: '39, 40, 41, 42' },
                  ].map(field => (
                    <div key={field.key}>
                      <label style={{ fontSize: '12px', fontWeight: '600', display: 'block', marginBottom: '4px' }}>
                        {field.label}
                      </label>
                      <input
                        value={form[field.key]}
                        onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' }}
                      />
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                  <button onClick={handleAdd} style={{
                    background: '#111', color: '#fff', border: 'none',
                    borderRadius: '8px', padding: '10px 20px',
                    fontSize: '13px', fontWeight: '600', cursor: 'pointer'
                  }}>Lưu</button>
                  <button onClick={() => setShowForm(false)} style={{
                    background: 'none', border: '1px solid #ddd',
                    borderRadius: '8px', padding: '10px 20px',
                    fontSize: '13px', cursor: 'pointer'
                  }}>Hủy</button>
                </div>
              </div>
            )}

            {/* Bảng */}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                  {['Sản phẩm', 'Thương hiệu', 'Danh mục', 'Giá', 'Sizes', 'Thao tác'].map(col => (
                    <th key={col} style={{ textAlign: 'left', padding: '10px 12px', color: '#888', fontWeight: '600', fontSize: '11px', letterSpacing: '1px' }}>
                      {col.toUpperCase()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f5f5f5' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#fafafa'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={p.image} alt={p.name} style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                        <span style={{ fontWeight: '500' }}>{p.name}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px', color: '#666' }}>{p.brand}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ background: '#f0f0f0', padding: '3px 10px', borderRadius: '20px', fontSize: '11px' }}>
                        {p.category}
                      </span>
                    </td>
                    <td style={{ padding: '12px', fontWeight: '600' }}>{p.price.toLocaleString()}đ</td>
                    <td style={{ padding: '12px', color: '#666' }}>{p.sizes.join(', ')}</td>
                    <td style={{ padding: '12px' }}>
                      <button onClick={() => handleDelete(p.id)} style={{
                        background: 'none', border: '1px solid #ffcdd2',
                        borderRadius: '6px', padding: '4px 10px',
                        fontSize: '11px', color: '#e53e3e', cursor: 'pointer'
                      }}>
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Placeholder các tab khác */}
        {activeTab !== 'products' && (
          <div style={{ background: '#fff', borderRadius: '16px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <p style={{ fontSize: '48px' }}>🚧</p>
            <p style={{ fontSize: '18px', fontWeight: '600', marginTop: '16px' }}>Đang phát triển</p>
            <p style={{ color: '#888', marginTop: '8px' }}>Tính năng này sẽ sớm ra mắt</p>
          </div>
        )}
      </div>
    </div>
  )
}