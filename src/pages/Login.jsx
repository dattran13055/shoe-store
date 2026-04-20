import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '80vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: '#fafafa', padding: '20px'
    }}>
      <div style={{
        background: '#fff', borderRadius: '20px',
        padding: '40px', width: '100%', maxWidth: '400px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '800' }}>👟 SHOE STORE</h1>
          <p style={{ color: '#888', fontSize: '14px', marginTop: '4px' }}>
            {isLogin ? 'Đăng nhập vào tài khoản' : 'Tạo tài khoản mới'}
          </p>
        </div>

        {/* Tab */}
        <div style={{ display: 'flex', background: '#f5f5f5', borderRadius: '10px', padding: '4px', marginBottom: '24px' }}>
          {['Đăng nhập', 'Đăng ký'].map((tab, i) => (
            <button key={tab} onClick={() => setIsLogin(i === 0)} style={{
              flex: 1, padding: '10px', border: 'none', borderRadius: '8px',
              background: isLogin === (i === 0) ? '#fff' : 'transparent',
              fontWeight: '600', fontSize: '13px', cursor: 'pointer',
              boxShadow: isLogin === (i === 0) ? '0 2px 8px rgba(0,0,0,0.08)' : 'none'
            }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Form */}
        {!isLogin && (
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Họ và tên</label>
            <input
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              placeholder="Nguyễn Văn A"
              style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
        )}

        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Email</label>
          <input
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            placeholder="example@email.com"
            type="email"
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', display: 'block', marginBottom: '6px' }}>Mật khẩu</label>
          <input
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            type="password"
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
          />
        </div>

        <button onClick={() => navigate('/')} style={{
          width: '100%', background: '#111', color: '#fff',
          border: 'none', borderRadius: '10px', padding: '14px',
          fontSize: '14px', fontWeight: '700', cursor: 'pointer'
        }}>
          {isLogin ? 'Đăng nhập' : 'Đăng ký'} →
        </button>

        {isLogin && (
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#888', marginTop: '16px' }}>
            <a href="#" style={{ color: '#111' }}>Quên mật khẩu?</a>
          </p>
        )}
      </div>
    </div>
  )
}