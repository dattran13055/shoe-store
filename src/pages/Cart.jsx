import { useNavigate } from 'react-router-dom'

export default function Cart({ cart, removeFromCart }) {
  const navigate = useNavigate()
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  if (cart.length === 0) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <p style={{ fontSize: '64px' }}>🛒</p>
      <h2 style={{ fontSize: '24px', fontWeight: '700', margin: '16px 0 8px' }}>Giỏ hàng trống</h2>
      <p style={{ color: '#888', marginBottom: '32px' }}>Bạn chưa thêm sản phẩm nào</p>
      <button onClick={() => navigate('/products')} style={{
        background: '#111', color: '#fff', border: 'none',
        borderRadius: '30px', padding: '12px 28px',
        fontSize: '14px', fontWeight: '600', cursor: 'pointer'
      }}>
        Tiếp tục mua sắm
      </button>
    </div>
  )

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '32px' }}>
        Giỏ hàng ({cart.reduce((s, i) => s + i.qty, 0)} sản phẩm)
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '32px' }}>

        {/* Danh sách sản phẩm */}
        <div>
          {cart.map(item => (
            <div key={`${item.id}-${item.selectedSize}`} style={{
              display: 'flex', gap: '16px', padding: '20px 0',
              borderBottom: '1px solid #f0f0f0', alignItems: 'center'
            }}>
              <img src={item.image} alt={item.name} style={{
                width: '90px', height: '90px', borderRadius: '10px',
                objectFit: 'cover', background: '#f5f5f5'
              }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '11px', color: '#999', letterSpacing: '2px' }}>{item.brand}</p>
                <p style={{ fontSize: '15px', fontWeight: '600', margin: '4px 0' }}>{item.name}</p>
                <p style={{ fontSize: '13px', color: '#666' }}>Size: {item.selectedSize} | SL: {item.qty}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '16px', fontWeight: '700', marginBottom: '8px' }}>
                  {(item.price * item.qty).toLocaleString()}đ
                </p>
                <button onClick={() => removeFromCart(item.id, item.selectedSize)} style={{
                  background: 'none', border: '1px solid #ddd',
                  borderRadius: '6px', padding: '4px 10px',
                  fontSize: '12px', color: '#888', cursor: 'pointer'
                }}>
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Tóm tắt đơn hàng */}
        <div style={{
          background: '#f9f9f9', borderRadius: '16px',
          padding: '24px', height: 'fit-content'
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px' }}>
            Tóm tắt đơn hàng
          </h3>
          {[
            { label: 'Tạm tính', value: `${total.toLocaleString()}đ` },
            { label: 'Phí vận chuyển', value: 'Miễn phí' },
          ].map(row => (
            <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px' }}>
              <span style={{ color: '#666' }}>{row.label}</span>
              <span style={{ fontWeight: '500' }}>{row.value}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #ddd', paddingTop: '16px', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: '700' }}>Tổng cộng</span>
            <span style={{ fontSize: '20px', fontWeight: '800' }}>{total.toLocaleString()}đ</span>
          </div>
          <button onClick={() => navigate('/checkout')} style={{
            width: '100%', background: '#111', color: '#fff',
            border: 'none', borderRadius: '10px', padding: '14px',
            fontSize: '14px', fontWeight: '700', cursor: 'pointer', marginTop: '20px'
          }}>
            Thanh toán ngay →
          </button>
          <button onClick={() => navigate('/products')} style={{
            width: '100%', background: 'none', color: '#111',
            border: 'none', fontSize: '13px', cursor: 'pointer',
            marginTop: '12px', textDecoration: 'underline'
          }}>
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    </div>
  )
}