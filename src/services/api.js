const BASE_URL = 'http://localhost:5000/api'

// Lấy tất cả sản phẩm
export const getProducts = async (params = {}) => {
  try {
    const query = new URLSearchParams(params).toString()
    const res = await fetch(`${BASE_URL}/products?${query}`)
    const data = await res.json()
    
    // Chuyển sizes từ string sang array
    return Array.isArray(data) ? data.map(p => ({
      ...p,
      sizes: p.sizes ? p.sizes.split(',').map(Number) : [],
      colors: p.colors ? p.colors.split(',') : [],
        category: p.category_name,
  brand: p.brand_name,
  price: p.price ? Number(p.price) : 0,
  oldPrice: p.old_price ? Number(p.old_price) : null,
    })) : []
  } catch (err) {
    console.error('Lỗi getProducts:', err)
    return []
  }
}


// Lấy chi tiết sản phẩm
export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}`)
  return res.json()
}

// Đặt hàng
export const createOrder = async (orderData) => {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  })
  return res.json()
}

// Đăng nhập
export const login = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  return res.json()
}

// Đăng ký
export const register = async (data) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return res.json()
}

// Thêm review
export const addReview = async (productId, data) => {
  const res = await fetch(`${BASE_URL}/products/${productId}/reviews`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  return res.json()
}