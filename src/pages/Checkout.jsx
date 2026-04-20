import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Checkout({ cart }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', address: '', payment: 'cod', note: '' })
  const [ordered, setOrdered] = useState(false)
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0)

  const handleOrder = () => {
    if (!form.name || !form.phone || !form.address) {
      alert('Vui lòng điền đầy đủ thông tin!')
      return
    }
    setOrdered(true)
  }

  if (ordered) return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <p style={{ fontSize: '64px' }}>🎉</p>
      <h2 style={{ fontSize: '28px', fontWeight: '800', margin: '16px 0 8px' }}>Đặt hàng thành công!</h2>
      <p style={{ color: '#666', marginBottom: '8px' }}>Cảm ơn {form.name} đã mua hàng!</p>
      <p style={{ color: '#888', fontSize: '13px', marginBottom: '32px' }}>Chúng tôi sẽ liên hệ xác nhận trong 30 phút</p>
      <button onClick={() => navigate('/')} style={{
        background: '#111', color: '#fff', border: 'none',
        borderRadius: '30px', padding: '12px 28px',
        fontSize: '14px', fontWeight: '600', cursor: 'pointer'
      }}>
        Về trang chủ
      </button>
    </div>
  )

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '32px' }}>Thanh toán</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '32px' }}>

        {/* Form */}
        <div>
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '20px' }}>Thông tin giao hàng</h3>
          {[
            { key: 'name', label: 'Họ và tên', placeholder: 'Nguyễn Văn A' },
            { key: 'phone', label: 'Số điện thoại', placeholder: '0901234567' },
            { key: 'address', label: 'Địa chỉ giao hàng', placeholder: '123 Đường ABC, Quận 1, TP.HCM' },
          ].map(field => (
            <div key={field.key} style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                {field.label} *
              </label>
              <input
                value={form[field.key]}
                onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                placeholder={field.placeholder}
                style={{
                  width: '100%', padding: '12px', border: '1px solid #ddd',
                  borderRadius: '8px', fontSize: '14px', outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          ))}

          {/* Ghi chú */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>
              Ghi chú
            </label>
            <textarea
              value={form.note}
              onChange={e => setForm({ ...form, note: e.target.value })}
              placeholder="Ghi chú cho đơn hàng..."
              rows={3}
              style={{
                width: '100%', padding: '12px', border: '1px solid #ddd',
                borderRadius: '8px', fontSize: '14px', outline: 'none',
                boxSizing: 'border-box', resize: 'vertical'
              }}
            />
          </div>

          {/* Thanh toán */}
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Phương thức thanh toán</h3>
          {[
            { value: 'cod', label: '💵 Thanh toán khi nhận hàng (COD)' },
            { value: 'bank', label: '🏦 Chuyển khoản ngân hàng' },
          ].map(opt => (
            <div key={opt.value}
              onClick={() => setForm({ ...form, payment: opt.value })}
              style={{
                padding: '14px 16px', border: form.payment === opt.value ? '2px solid #111' : '1px solid #ddd',
                borderRadius: '10px', cursor: 'pointer', marginBottom: '10px',
                background: form.payment === opt.value ? '#fafafa' : '#fff',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}>
              <div style={{
                width: '18px', height: '18px', borderRadius: '50%',
                border: form.payment === opt.value ? '5px solid #111' : '2px solid #ddd',
                flexShrink: 0
              }} />
              <span style={{ fontSize: '14px', fontWeight: '500' }}>{opt.label}</span>
            </div>
          ))}
        </div>

        {/* Tóm tắt */}
        <div>
          <div style={{ background: '#f9f9f9', borderRadius: '16px', padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>
              Đơn hàng ({cart.reduce((s, i) => s + i.qty, 0)} sản phẩm)
            </h3>
            {cart.map(item => (
              <div key={`${item.id}-${item.selectedSize}`} style={{
                display: 'flex', justifyContent: 'space-between',
                marginBottom: '10px', fontSize: '13px'
              }}>
                <span style={{ color: '#555' }}>{item.name} x{item.qty} (size {item.selectedSize})</span>
                <span style={{ fontWeight: '600' }}>{(item.price * item.qty).toLocaleString()}đ</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid #ddd', paddingTop: '14px', marginTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '700' }}>Tổng cộng</span>
              <span style={{ fontSize: '18px', fontWeight: '800' }}>{total.toLocaleString()}đ</span>
            </div>
          </div>

          <button onClick={handleOrder} style={{
            width: '100%', background: '#111', color: '#fff',
            border: 'none', borderRadius: '10px', padding: '16px',
            fontSize: '15px', fontWeight: '700', cursor: 'pointer', marginTop: '16px'
          }}>
            Đặt hàng ngay 🎉
          </button>
        </div>
      </div>
    </div>
  )
}