export default function Footer() {
  return (
    <footer style={{
      background: '#111', color: '#fff',
      padding: '40px', marginTop: '80px',
      textAlign: 'center'
    }}>
      <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '12px' }}>
        👟 SHOE STORE
      </h2>
      <p style={{ color: '#888', fontSize: '13px', marginBottom: '20px' }}>
        Giày dép chính hãng — Đúng size — Giao nhanh
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '20px' }}>
        {['Trang chủ', 'Sản phẩm', 'Liên hệ', 'Chính sách đổi trả'].map(item => (
          <a key={item} href="#" style={{ color: '#aaa', fontSize: '13px', textDecoration: 'none' }}>
            {item}
          </a>
        ))}
      </div>
      <p style={{ color: '#555', fontSize: '12px' }}>© 2025 Shoe Store. All rights reserved.</p>
    </footer>
  )
}