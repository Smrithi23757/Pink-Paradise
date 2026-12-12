
import { useState, useEffect } from 'react'
import './App.css'

const initialProducts = [
  { id: 1, name: 'Elegant Handbag', price: 499, category: 'Handbags', description: 'A stylish everyday handbag with a beautiful design. Perfect for outings, college and casual occasions.', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500' },
  { id: 2, name: 'Classic Watch', price: 599, category: 'Accessories', description: 'A timeless accessory that adds a polished touch to your everyday style.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { id: 3, name: 'Trendy Sunglasses', price: 299, category: 'Accessories', description: 'Stylish sunglasses to complete your everyday look.', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500' },
  { id: 4, name: 'Pretty Footwear', price: 399, category: 'Footwear', description: 'Comfortable and fashionable footwear for everyday use.', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500' },
  { id: 5, name: 'Minimal Jewellery', price: 199, category: 'Accessories', description: 'Beautiful minimal jewellery for everyday styling.', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500' },
  { id: 6, name: 'Fashion Outfit', price: 699, category: 'Clothing', description: 'A trendy wardrobe essential for casual and special occasions.', image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500' },
  { id: 7, name: 'Casual Top', price: 349, category: 'Clothing', description: 'A comfortable and stylish top for your everyday wardrobe.', image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500' },
  { id: 8, name: 'Cute Mini Purse', price: 249, category: 'Handbags', description: 'A cute and stylish mini purse for outings and everyday use.', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500' }
]

const orderStages = [
  'Order Placed',
  'Confirmed',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered'
]

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

// INVOICE / DOWNLOAD BILL
function downloadInvoice(order) {
  if (!order) return

  const escapeHTML = value =>
    String(value ?? '').replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character])

  const items = Array.isArray(order.items) ? order.items : []

  const productRows = items.map(item => `
    <tr>
      <td>${escapeHTML(item.name)}</td>
      <td>${Number(item.quantity || 0)}</td>
      <td>₹${Number(item.price || 0).toFixed(2)}</td>
      <td>₹${(Number(item.price || 0) * Number(item.quantity || 0)).toFixed(2)}</td>
    </tr>
  `).join('')

  const invoiceWindow = window.open('', '_blank')

  if (!invoiceWindow) {
    alert('Please allow pop-ups in your browser to download your invoice.')
    return
  }

  invoiceWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Invoice ${escapeHTML(order.id)}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 35px;
          font-family: Arial, sans-serif;
          color: #513344;
          background: #fff;
        }

        .invoice {
          max-width: 800px;
          margin: auto;
          padding: 35px;
          border: 1px solid #f2c9d9;
          border-radius: 12px;
        }

        .invoice-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          border-bottom: 3px solid #e75480;
          padding-bottom: 20px;
        }

        .brand {
          color: #d6336c;
          font-size: 29px;
          font-weight: bold;
          margin: 0;
        }

        .invoice-title {
          color: #d6336c;
          font-size: 25px;
          text-align: right;
          margin: 0;
        }

        .muted {
          color: #987386;
          font-size: 13px;
        }

        .details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 25px;
          margin: 25px 0;
        }

        .details h3 {
          color: #c93668;
          margin-bottom: 10px;
        }

        .details p {
          margin: 7px 0;
          overflow-wrap: anywhere;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 25px;
        }

        th {
          background: #fce4ed;
          color: #a83260;
          text-align: left;
        }

        th, td {
          padding: 13px 10px;
          border-bottom: 1px solid #f3dce5;
          font-size: 13px;
        }

        .totals {
          width: 300px;
          max-width: 100%;
          margin: 25px 0 0 auto;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
        }

        .grand-total {
          border-top: 2px solid #e75480;
          margin-top: 8px;
          padding-top: 14px;
          color: #c93668;
          font-size: 20px;
          font-weight: bold;
        }

        .thank-you {
          margin-top: 35px;
          padding: 18px;
          text-align: center;
          border-radius: 10px;
          background: #fff0f5;
          color: #c93668;
        }

        .print-button {
          display: block;
          margin: 25px auto 0;
          padding: 12px 25px;
          border: none;
          border-radius: 25px;
          background: #e75480;
          color: white;
          font-size: 15px;
          font-weight: bold;
          cursor: pointer;
        }

        @media print {
          body {
            padding: 0;
          }

          .invoice {
            border: none;
            padding: 15px;
          }

          .print-button {
            display: none;
          }
        }

        @media(max-width: 550px) {
          body {
            padding: 10px;
          }

          .invoice {
            padding: 15px;
          }

          .details {
            grid-template-columns: 1fr;
          }

          th, td {
            padding: 8px 5px;
            font-size: 11px;
          }

          .brand {
            font-size: 22px;
          }

          .invoice-title {
            font-size: 19px;
          }
        }
      </style>
    </head>

    <body>
      <div class="invoice">
        <div class="invoice-header">
          <div>
            <h1 class="brand">♡ Pink Paradise</h1>
            <p class="muted">Fashion, beauty and happiness!</p>
          </div>
          <div>
            <h2 class="invoice-title">INVOICE</h2>
            <p class="muted">Order ID: ${escapeHTML(order.id)}</p>
          </div>
        </div>

        <div class="details">
          <div>
            <h3>Customer Details</h3>
            <p><strong>Name:</strong> ${escapeHTML(order.name)}</p>
            <p><strong>Email:</strong> ${escapeHTML(order.email)}</p>
            <p><strong>Mobile:</strong> ${escapeHTML(order.mobile)}</p>
            <p><strong>Address:</strong> ${escapeHTML(order.address)}</p>
          </div>

          <div>
            <h3>Order Details</h3>
            <p><strong>Order ID:</strong> ${escapeHTML(order.id)}</p>
            <p><strong>Order Date:</strong> ${escapeHTML(order.date)}</p>
            <p><strong>Payment:</strong> ${escapeHTML(order.payment)}</p>
            <p><strong>Status:</strong> ${escapeHTML(order.status)}</p>
          </div>
        </div>

        <h3 style="color:#c93668;">Purchased Products</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${productRows}
          </tbody>
        </table>

        <div class="totals">
          <div class="total-row">
            <span>Original Amount</span>
            <strong>₹${Number(order.originalTotal ?? order.total ?? 0).toFixed(2)}</strong>
          </div>

          <div class="total-row">
            <span>Coupon</span>
            <strong>${escapeHTML(order.coupon || 'No Coupon')}</strong>
          </div>

          <div class="total-row">
            <span>Discount</span>
            <strong>- ₹${Number(order.discount || 0).toFixed(2)}</strong>
          </div>

          <div class="total-row grand-total">
            <span>Final Amount</span>
            <span>₹${Number(order.total || 0).toFixed(2)}</span>
          </div>
        </div>

        <div class="thank-you">
          <h3>Thank you for shopping with Pink Paradise! ♡</h3>
          <p>We hope you love your purchase.</p>
        </div>

        <button class="print-button" onclick="window.print()">
          Download / Save Invoice as PDF
        </button>
      </div>
    </body>
    </html>
  `)

  invoiceWindow.document.close()
}

// ORDER TRACKING TIMELINE
function OrderTimeline({ status }) {
  if (status === 'Cancelled') {
    return (
      <div className="tracking-cancelled">
        <span>✕</span>
        <div>
          <strong>Order Cancelled</strong>
          <p>This order has been cancelled.</p>
        </div>
      </div>
    )
  }

  const currentIndex = orderStages.indexOf(status)

  return (
    <div className="tracking-timeline">
      <div className="tracking-heading">
        <div>
          <h3>📦 Track Your Order</h3>
          <p>Follow your order journey with us!</p>
        </div>
        <span className="tracking-count">
          {currentIndex >= 0 ? `${currentIndex + 1}/6` : '0/6'}
        </span>
      </div>

      <div className="tracking-progress">
        <div
          className="tracking-progress-fill"
          style={{
            width: currentIndex >= 0
              ? `${(currentIndex / (orderStages.length - 1)) * 100}%`
              : '0%'
          }}
        />
      </div>

      <div className="tracking-steps">
        {orderStages.map((stage, index) => {
          const completed = currentIndex >= index
          const active = currentIndex === index

          return (
            <div
              className={`tracking-step ${completed ? 'step-completed' : ''} ${active ? 'step-active' : ''}`}
              key={stage}
            >
              <div className="tracking-step-icon">
                {completed ? '✓' : index + 1}
              </div>
              <div className="tracking-step-content">
                <strong>{stage}</strong>
                <small>
                  {active
                    ? 'Current order status'
                    : completed
                      ? 'Successfully completed'
                      : 'Waiting for this stage'}
                </small>
              </div>
              {active && <span className="current-stage-label">CURRENT</span>}
            </div>
          )
        })}
      </div>

      {status === 'Delivered' && (
        <div className="tracking-delivered">
          🎉 Your order has been delivered. Enjoy your purchase!
        </div>
      )}
    </div>
  )
}

function App() {
  const [products, setProducts] = useState(() => readStorage('products', initialProducts))
  const [cart, setCart] = useState(() => readStorage('cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('wishlist', []))
  const [orders, setOrders] = useState(() => readStorage('orders', []))
  const [reviews, setReviews] = useState(() => readStorage('reviews', {}))

  const [stock, setStock] = useState(() => {
    const saved = readStorage('productStock', null)
    return saved || Object.fromEntries(initialProducts.map(p => [p.id, 10]))
  })

  const [profile, setProfile] = useState(() =>
    readStorage('profile', { name: '', email: '', mobile: '', address: '' })
  )

  const [page, setPage] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [orderDetails, setOrderDetails] = useState(null)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState('All')

  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponMessage, setCouponMessage] = useState('')
  const [couponError, setCouponError] = useState(false)

  const [reviewName, setReviewName] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)

  const [customer, setCustomer] = useState(() => {
    const saved = readStorage('profile', {})
    return {
      name: saved.name || '',
      email: saved.email || '',
      mobile: saved.mobile || '',
      address: saved.address || '',
      payment: 'Cash on Delivery'
    }
  })

  const emptyProduct = {
    name: '',
    price: '',
    category: 'Handbags',
    description: '',
    image: '',
    stock: 10
  }

  const [productForm, setProductForm] = useState(emptyProduct)
  const [editingProductId, setEditingProductId] = useState(null)
  const [adminTab, setAdminTab] = useState('dashboard')
  const [adminSearch, setAdminSearch] = useState('')

  useEffect(() => localStorage.setItem('products', JSON.stringify(products)), [products])
  useEffect(() => localStorage.setItem('cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('reviews', JSON.stringify(reviews)), [reviews])
  useEffect(() => localStorage.setItem('profile', JSON.stringify(profile)), [profile])
  useEffect(() => localStorage.setItem('productStock', JSON.stringify(stock)), [stock])

  const getAverageRating = id => {
    const list = reviews[id] || []
    if (!list.length) return 'No ratings yet'
    return (list.reduce((sum, r) => sum + r.rating, 0) / list.length).toFixed(1)
  }

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || product.category === category

    const matchesPrice =
      priceRange === 'All' ||
      (priceRange === 'under300' && product.price < 300) ||
      (priceRange === '300to500' && product.price >= 300 && product.price <= 500) ||
      (priceRange === '500to700' && product.price > 500 && product.price <= 700)

    return matchesSearch && matchesCategory && matchesPrice
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'lowToHigh') return a.price - b.price
    if (sortBy === 'highToLow') return b.price - a.price
    if (sortBy === 'newest') return b.id - a.id

    if (sortBy === 'popular') {
      const ar = reviews[a.id] || []
      const br = reviews[b.id] || []
      const aRating = ar.length ? ar.reduce((s, r) => s + r.rating, 0) / ar.length : 0
      const bRating = br.length ? br.reduce((s, r) => s + r.rating, 0) / br.length : 0
      return bRating - aRating || br.length - ar.length
    }

    return a.id - b.id
  })

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const discount = appliedCoupon
    ? appliedCoupon.type === 'percentage'
      ? Math.round(total * appliedCoupon.value / 100)
      : Math.min(appliedCoupon.value, total)
    : 0

  const finalTotal = Math.max(0, total - discount)

  const completedOrders = orders.filter(order => order.status === 'Delivered').length
  const totalSpent = orders
    .filter(order => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + Number(order.total || 0), 0)

  const stockLabel = product => {
    const quantity = Number(stock[product.id] ?? 10)
    if (quantity === 0) return 'Out of Stock'
    if (quantity <= 3) return `Only ${quantity} left!`
    return `${quantity} items available`
  }

  const stockClass = product => {
    const quantity = Number(stock[product.id] ?? 10)
    if (quantity === 0) return 'stock-out'
    if (quantity <= 3) return 'stock-low'
    return 'stock-in'
  }

  const addToCart = product => {
    const available = Number(stock[product.id] ?? 10)
    const existing = cart.find(item => item.id === product.id)
    const currentQuantity = existing ? existing.quantity : 0

    if (available <= 0) {
      alert('Sorry! This product is out of stock. 💗')
      return
    }

    if (currentQuantity >= available) {
      alert('Sorry! You cannot add more than the available stock.')
      return
    }

    setCart(previous => {
      const item = previous.find(p => p.id === product.id)
      if (item) {
        return previous.map(p =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      }
      return [...previous, { ...product, quantity: 1 }]
    })

    alert(product.name + ' added to cart! 💗')
  }

  const updateQuantity = (id, change) => {
    const item = cart.find(p => p.id === id)
    if (!item) return

    if (change > 0 && item.quantity >= Number(stock[id] ?? 10)) {
      alert('You have reached the available stock limit!')
      return
    }

    setCart(previous =>
      previous
        .map(p => p.id === id ? { ...p, quantity: p.quantity + change } : p)
        .filter(p => p.quantity > 0)
    )
  }

  const removeFromCart = id => setCart(previous => previous.filter(item => item.id !== id))

  const toggleWishlist = product => {
    const exists = wishlist.some(item => item.id === product.id)

    if (exists) {
      setWishlist(previous => previous.filter(item => item.id !== product.id))
      alert('Removed from Wishlist 💔')
    } else {
      setWishlist(previous => [...previous, product])
      alert('Added to Wishlist ❤️')
    }
  }

  const openProductDetails = product => {
    setSelectedProduct(product)
    setReviewName('')
    setReviewText('')
    setReviewRating(5)
    setPage('productDetails')
  }

  const saveProfile = e => {
    e.preventDefault()

    setCustomer(previous => ({
      ...previous,
      name: profile.name,
      email: profile.email,
      mobile: profile.mobile,
      address: profile.address
    }))

    alert('Your profile has been saved successfully! 💗')
    setPage('account')
  }

  const openCheckout = () => {
    setCustomer(previous => ({
      ...previous,
      name: profile.name || previous.name,
      email: profile.email || previous.email,
      mobile: profile.mobile || previous.mobile,
      address: profile.address || previous.address
    }))
    setPage('checkout')
  }

  const submitReview = e => {
    e.preventDefault()

    if (!selectedProduct || !reviewName.trim() || !reviewText.trim()) {
      alert('Please fill in all review details.')
      return
    }

    const newReview = {
      id: Date.now(),
      name: reviewName.trim(),
      text: reviewText.trim(),
      rating: reviewRating,
      date: new Date().toLocaleDateString()
    }

    setReviews(previous => ({
      ...previous,
      [selectedProduct.id]: [...(previous[selectedProduct.id] || []), newReview]
    }))

    setReviewName('')
    setReviewText('')
    setReviewRating(5)
    alert('Thank you for your review! 💗')
  }

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase()

    const coupons = {
      PINK10: { type: 'percentage', value: 10 },
      WELCOME20: { type: 'percentage', value: 20 },
      SAVE50: { type: 'fixed', value: 50 }
    }

    if (total === 0) {
      setCouponError(true)
      setCouponMessage('Your cart is empty!')
    } else if (coupons[code]) {
      setAppliedCoupon({ code, ...coupons[code] })
      setCouponError(false)
      setCouponMessage('Coupon applied successfully! 💗')
    } else {
      setAppliedCoupon(null)
      setCouponError(true)
      setCouponMessage('Invalid coupon code. Please try again!')
    }
  }

  const removeCoupon = () => {
    setAppliedCoupon(null)
    setCouponCode('')
    setCouponMessage('')
    setCouponError(false)
  }

  const placeOrder = e => {
    e.preventDefault()

    if (!cart.length) {
      alert('Your cart is empty!')
      return
    }

    const unavailable = cart.find(item =>
      item.quantity > Number(stock[item.id] ?? 10)
    )

    if (unavailable) {
      alert('Sorry! Stock is insufficient for ' + unavailable.name + '. Please update your cart.')
      return
    }

    const newOrder = {
      id: 'PP' + Date.now(),
      name: customer.name,
      email: customer.email,
      mobile: customer.mobile,
      address: customer.address,
      payment: customer.payment,
      items: [...cart],
      originalTotal: total,
      coupon: appliedCoupon ? appliedCoupon.code : 'No Coupon',
      discount,
      total: finalTotal,
      date: new Date().toLocaleString(),
      status: 'Order Placed',
      returnStatus: 'Not Requested',
      returnReason: '',
      stockRestored: false,
      returnStockRestored: false
    }

    setStock(previous => {
      const updated = { ...previous }
      cart.forEach(item => {
        updated[item.id] = Math.max(0, Number(updated[item.id] ?? 10) - item.quantity)
      })
      return updated
    })

    setOrders(previous => [newOrder, ...previous])
    setOrderDetails(newOrder)
    setCart([])

    setProfile({
      name: customer.name,
      email: customer.email,
      mobile: customer.mobile,
      address: customer.address
    })

    setPage('success')
    removeCoupon()
    setCustomer(previous => ({ ...previous, payment: 'Cash on Delivery' }))
  }

  const cancelOrder = id => {
    const order = orders.find(item => item.id === id)
    if (!order) return

    if (!['Order Placed', 'Confirmed', 'Packed'].includes(order.status)) {
      alert('This order can no longer be cancelled.')
      return
    }

    if (!window.confirm('Are you sure you want to cancel this order?')) return

    if (!order.stockRestored) {
      setStock(previous => {
        const updated = { ...previous }
        order.items.forEach(item => {
          updated[item.id] = Number(updated[item.id] ?? 0) + item.quantity
        })
        return updated
      })
    }

    setOrders(previous => previous.map(item =>
      item.id === id
        ? { ...item, status: 'Cancelled', stockRestored: true }
        : item
    ))

    alert('Your order has been cancelled successfully. 💗')
  }

  const requestReturn = id => {
    const order = orders.find(item => item.id === id)
    if (!order || order.status !== 'Delivered') {
      alert('Only delivered orders can be returned.')
      return
    }

    if (order.returnStatus && order.returnStatus !== 'Not Requested') {
      alert('A return request already exists for this order.')
      return
    }

    const reason = window.prompt('Please enter the reason for returning this order:')
    if (!reason || !reason.trim()) {
      alert('Please enter a return reason.')
      return
    }

    setOrders(previous => previous.map(item =>
      item.id === id
        ? {
            ...item,
            returnStatus: 'Requested',
            returnReason: reason.trim(),
            returnStockRestored: false
          }
        : item
    ))

    alert('Your return request has been submitted! 💗')
  }

  const updateReturnStatus = (id, status) => {
    const order = orders.find(item => item.id === id)
    if (!order) return

    if (order.returnStatus !== 'Requested') {
      alert('Only requested returns can be reviewed.')
      return
    }

    if (status === 'Approved' && !order.returnStockRestored) {
      setStock(previous => {
        const updated = { ...previous }
        order.items.forEach(item => {
          updated[item.id] = Number(updated[item.id] ?? 0) + item.quantity
        })
        return updated
      })
    }

    setOrders(previous => previous.map(item =>
      item.id === id
        ? {
            ...item,
            returnStatus: status,
            returnStockRestored: status === 'Approved'
          }
        : item
    ))

    alert(`Return request ${status.toLowerCase()} successfully.`)
  }

  const updateOrderStatus = (id, status) => {
    const order = orders.find(item => item.id === id)
    if (!order) return

    if (order.status === 'Cancelled' && status !== 'Cancelled') {
      alert('A cancelled order cannot be reopened.')
      return
    }

    if (status === 'Cancelled' && order.status !== 'Cancelled') {
      if (!order.stockRestored) {
        setStock(previous => {
          const updated = { ...previous }
          order.items.forEach(item => {
            updated[item.id] = Number(updated[item.id] ?? 0) + item.quantity
          })
          return updated
        })
      }

      setOrders(previous => previous.map(item =>
        item.id === id
          ? { ...item, status, stockRestored: true }
          : item
      ))
      return
    }

    setOrders(previous => previous.map(item =>
      item.id === id ? { ...item, status } : item
    ))
  }

  const saveProduct = e => {
    e.preventDefault()

    const name = productForm.name.trim()
    const price = Number(productForm.price)
    const quantity = Number(productForm.stock)

    if (!name || !productForm.image.trim() || !productForm.description.trim()) {
      alert('Please fill in all product details.')
      return
    }

    if (!Number.isFinite(price) || price <= 0) {
      alert('Please enter a valid product price.')
      return
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
      alert('Please enter a valid stock quantity.')
      return
    }

    if (editingProductId !== null) {
      setProducts(previous => previous.map(product =>
        product.id === editingProductId
          ? { ...product, name, price, category: productForm.category, description: productForm.description.trim(), image: productForm.image.trim() }
          : product
      ))

      setStock(previous => ({ ...previous, [editingProductId]: quantity }))
      alert('Product updated successfully! 💗')
    } else {
      const newId = Math.max(0, ...products.map(p => Number(p.id))) + 1
      const newProduct = {
        id: newId,
        name,
        price,
        category: productForm.category,
        description: productForm.description.trim(),
        image: productForm.image.trim()
      }

      setProducts(previous => [...previous, newProduct])
      setStock(previous => ({ ...previous, [newId]: quantity }))
      alert('New product added successfully! 💗')
    }

    setProductForm(emptyProduct)
    setEditingProductId(null)
    setAdminTab('products')
  }

  const editProduct = product => {
    setEditingProductId(product.id)
    setProductForm({
      name: product.name,
      price: String(product.price),
      category: product.category,
      description: product.description,
      image: product.image,
      stock: Number(stock[product.id] ?? 10)
    })
    setAdminTab('add')
  }

  const deleteProduct = id => {
    const product = products.find(p => p.id === id)
    if (!product) return

    if (!window.confirm(`Are you sure you want to delete ${product.name}?`)) return

    setProducts(previous => previous.filter(p => p.id !== id))
    setStock(previous => {
      const updated = { ...previous }
      delete updated[id]
      return updated
    })
    setCart(previous => previous.filter(p => p.id !== id))
    setWishlist(previous => previous.filter(p => p.id !== id))

    if (selectedProduct?.id === id) {
      setSelectedProduct(null)
      setPage('home')
    }

    alert('Product deleted successfully!')
  }

  const updateAdminStock = (id, value) => {
    const quantity = Number(value)
    if (!Number.isInteger(quantity) || quantity < 0) return
    setStock(previous => ({ ...previous, [id]: quantity }))
  }

  const adminProducts = products.filter(product =>
    product.name.toLowerCase().includes(adminSearch.toLowerCase())
  )

  const totalRevenue = orders
    .filter(order => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + Number(order.total || 0), 0)

  const lowStockCount = products.filter(product =>
    Number(stock[product.id] ?? 10) <= 3
  ).length

  const productCard = product => (
    <div className="product-card" key={product.id}>
      <img src={product.image} alt={product.name} className="clickable-product-image" onClick={() => openProductDetails(product)} />
      <h3 className="clickable-product-name" onClick={() => openProductDetails(product)}>{product.name}</h3>
      <p>₹{product.price}</p>
      <p className="small-rating">⭐ {getAverageRating(product.id)}</p>
      <p className={stockClass(product)}>{stockLabel(product)}</p>
      <button className="details-button" onClick={() => openProductDetails(product)}>View Details</button>
      <button disabled={Number(stock[product.id] ?? 10) === 0} className={Number(stock[product.id] ?? 10) === 0 ? 'disabled-stock-button' : ''} onClick={() => addToCart(product)}>
        {Number(stock[product.id] ?? 10) === 0 ? 'Out of Stock' : '♡ Add to Cart'}
      </button>
      <button onClick={() => toggleWishlist(product)}>
        {wishlist.some(item => item.id === product.id) ? '❤️ Wishlisted' : '♡ Wishlist'}
      </button>
    </div>
  )

  return (
    <div className="App">
      <header className="header">
        <h1 onClick={() => setPage('home')}>♡ Pink Paradise</h1>
        <div className="header-buttons">
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('wishlist')}>❤️ Wishlist ({wishlist.length})</button>
          <button onClick={() => setPage('cart')}>🛒 Cart ({cartCount})</button>
          <button onClick={() => setPage('orders')}>📦 My Orders</button>
          <button onClick={() => setPage('account')}>👤 My Account</button>
          <button className="admin-header-button" onClick={() => { setPage('admin'); setAdminTab('dashboard') }}>⚙️ Admin</button>
        </div>
      </header>

      {page === 'home' && (
        <>
          <section className="hero">
            <h1>Shop Your Happiness ♡</h1>
            <p>Little things that make you feel beautiful.</p>
            <h3>Style is affordable. Happiness is priceless!</h3>
          </section>
          <h2 className="heading">Our Beautiful Collection ♡</h2>
          <div className="search-section">
            <input placeholder="Search your favourite products..." value={search} onChange={e => setSearch(e.target.value)} />
            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Handbags">Handbags</option>
              <option value="Accessories">Accessories</option>
              <option value="Footwear">Footwear</option>
              <option value="Clothing">Clothing</option>
            </select>
            <select value={priceRange} onChange={e => setPriceRange(e.target.value)}>
              <option value="All">All Price Ranges</option>
              <option value="under300">Below ₹300</option>
              <option value="300to500">₹300 - ₹500</option>
              <option value="500to700">₹500 - ₹700</option>
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="featured">Sort: Featured</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="popular">Most Popular</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
          <p className="product-count">Showing {sortedProducts.length} product(s) ♡</p>
          <div className="products">
            {sortedProducts.length ? sortedProducts.map(productCard) : <h3>No products found! 💗</h3>}
          </div>
        </>
      )}

      {page === 'account' && (
        <section className="account-container">
          <div className="account-welcome">
            <div>
              <p className="account-eyebrow">YOUR PERSONAL SPACE</p>
              <h1>My Account ♡</h1>
              <p>Welcome back, {profile.name || 'Beautiful'}!</p>
              <span>Manage your profile, orders and favourite products in one place.</span>
            </div>
            <div className="account-avatar">♡</div>
          </div>
          <div className="account-stats">
            <div className="account-stat-card"><span>📦</span><p>Total Orders</p><h2>{orders.length}</h2></div>
            <div className="account-stat-card"><span>💗</span><p>Wishlist Items</p><h2>{wishlist.length}</h2></div>
            <div className="account-stat-card"><span>🛒</span><p>Cart Items</p><h2>{cartCount}</h2></div>
            <div className="account-stat-card"><span>🎁</span><p>Delivered Orders</p><h2>{completedOrders}</h2></div>
          </div>
          <div className="account-content-grid">
            <div className="account-profile-card">
              <div className="account-card-heading"><h2>Personal Information</h2><span>♡</span></div>
              <div className="account-detail"><small>FULL NAME</small><p>{profile.name || 'Not added yet'}</p></div>
              <div className="account-detail"><small>EMAIL ADDRESS</small><p>{profile.email || 'Not added yet'}</p></div>
              <div className="account-detail"><small>MOBILE NUMBER</small><p>{profile.mobile || 'Not added yet'}</p></div>
              <div className="account-detail"><small>DELIVERY ADDRESS</small><p>{profile.address || 'Not added yet'}</p></div>
              <button className="checkout-button account-main-button" onClick={() => setPage('profile')}>✏️ Edit My Profile</button>
            </div>
            <div className="account-shortcuts-card">
              <h2>Quick Access</h2>
              <button className="account-shortcut" onClick={() => setPage('orders')}><span className="shortcut-icon">📦</span><span><strong>My Orders</strong><small>Track and view your purchases</small></span><b>›</b></button>
              <button className="account-shortcut" onClick={() => setPage('wishlist')}><span className="shortcut-icon">❤️</span><span><strong>My Wishlist</strong><small>Your saved favourite products</small></span><b>›</b></button>
              <button className="account-shortcut" onClick={() => setPage('cart')}><span className="shortcut-icon">🛒</span><span><strong>Shopping Cart</strong><small>Review items before checkout</small></span><b>›</b></button>
              <button className="account-shortcut" onClick={() => setPage('home')}><span className="shortcut-icon">🛍️</span><span><strong>Continue Shopping</strong><small>Discover something beautiful</small></span><b>›</b></button>
            </div>
          </div>
          <div className="account-orders-card">
            <div className="account-card-heading"><h2>Recent Orders</h2><button onClick={() => setPage('orders')}>View All →</button></div>
            {orders.length === 0 ? (
              <div className="account-empty"><span>🛍️</span><h3>No orders yet!</h3><p>Your purchases will appear here once you place an order.</p><button className="checkout-button" onClick={() => setPage('home')}>Start Shopping ♡</button></div>
            ) : orders.slice(0, 3).map(order => (
              <div className="account-order-row" key={order.id}>
                <div><strong>{order.id}</strong><p>{order.date}</p><small>{order.items.length} product(s)</small></div>
                <div className="account-order-right"><strong>₹{order.total}</strong><span className={`account-status ${order.status === 'Delivered' ? 'delivered' : order.status === 'Cancelled' ? 'cancelled' : ''}`}>{order.status}</span></div>
              </div>
            ))}
          </div>
          <div className="account-spending"><span>💗</span><div><small>YOUR TOTAL PURCHASES</small><h2>₹{totalSpent}</h2></div><p>Thank you for shopping with Pink Paradise!</p></div>
          <button className="remove-button account-back-button" onClick={() => setPage('home')}>← Back to Shopping</button>
        </section>
      )}

      {page === 'profile' && (
        <section className="profile-container">
          <h1 className="heading">👤 My Profile ♡</h1>
          <p className="profile-intro">Keep your personal details and delivery address saved here.</p>
          <form className="profile-form" onSubmit={saveProfile}>
            <label>Full Name</label>
            <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} placeholder="Enter your full name" required />
            <label>Email Address</label>
            <input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} placeholder="Enter your email" required />
            <label>Mobile Number</label>
            <input type="tel" value={profile.mobile} onChange={e => setProfile({ ...profile, mobile: e.target.value })} placeholder="Enter 10-digit mobile number" pattern="[0-9]{10}" maxLength="10" required />
            <label>Delivery Address</label>
            <textarea value={profile.address} onChange={e => setProfile({ ...profile, address: e.target.value })} placeholder="Enter your complete delivery address" rows="4" required />
            <button type="submit" className="checkout-button">💗 Save Profile</button>
          </form>
          <div className="profile-details">
            <h2>Saved Account Details</h2>
            <p><strong>Name:</strong> {profile.name || 'Not added yet'}</p>
            <p><strong>Email:</strong> {profile.email || 'Not added yet'}</p>
            <p><strong>Mobile:</strong> {profile.mobile || 'Not added yet'}</p>
            <p><strong>Address:</strong> {profile.address || 'Not added yet'}</p>
          </div>
          <button className="remove-button" onClick={() => setPage('account')}>← Back to My Account</button>
        </section>
      )}

      {page === 'productDetails' && selectedProduct && (
        <section className="product-details-section">
          <button className="remove-button back-button" onClick={() => setPage('home')}>← Back to Shopping</button>
          <div className="product-details-card">
            <div className="product-details-image"><img src={selectedProduct.image} alt={selectedProduct.name} /></div>
            <div className="product-details-info">
              <p className="details-category">{selectedProduct.category}</p>
              <h1>{selectedProduct.name}</h1>
              <h2 className="details-price">₹{selectedProduct.price}</h2>
              <p className="details-description">{selectedProduct.description}</p>
              <p className={stockClass(selectedProduct)}>{stockLabel(selectedProduct)}</p>
              <div className="details-highlights"><p>♡ Carefully selected style</p><p>♡ Affordable everyday fashion</p><p>♡ Easy to pair with your favourite looks</p></div>
              <button className="checkout-button" disabled={Number(stock[selectedProduct.id] ?? 10) === 0} onClick={() => addToCart(selectedProduct)}>{Number(stock[selectedProduct.id] ?? 10) === 0 ? 'Out of Stock' : '🛒 Add to Cart'}</button>
              <button className="details-wishlist-button" onClick={() => toggleWishlist(selectedProduct)}>{wishlist.some(item => item.id === selectedProduct.id) ? '❤️ Remove from Wishlist' : '♡ Add to Wishlist'}</button>
            </div>
          </div>
          <section className="reviews-section">
            <h2>Customer Reviews ♡</h2>
            <div className="average-rating"><h1>⭐ {getAverageRating(selectedProduct.id)}</h1><p>{(reviews[selectedProduct.id] || []).length} customer review(s)</p></div>
            <form className="review-form" onSubmit={submitReview}>
              <h3>Write Your Review 💗</h3>
              <input value={reviewName} onChange={e => setReviewName(e.target.value)} placeholder="Your Name" required />
              <label>Give your rating:</label>
              <div className="star-picker">{[1, 2, 3, 4, 5].map(star => <button type="button" key={star} className={star <= reviewRating ? 'star selected-star' : 'star'} onClick={() => setReviewRating(star)}>★</button>)}</div>
              <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Write your experience about this product..." required />
              <button type="submit" className="checkout-button">Submit Review ♡</button>
            </form>
            <div className="review-list">
              <h3>What Customers Say</h3>
              {(reviews[selectedProduct.id] || []).length === 0 ? <p>No reviews yet. Be the first to review! 💗</p> : [...reviews[selectedProduct.id]].reverse().map(review => (
                <div className="review-card" key={review.id}><h4>{review.name}</h4><p className="review-stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</p><p>{review.text}</p><small>{review.date}</small></div>
              ))}
            </div>
          </section>
        </section>
      )}

      {page === 'wishlist' && (
        <section className="cart-section">
          <h1>❤️ My Wishlist</h1>
          {wishlist.length === 0 ? <h2>Your Wishlist is empty! 💗</h2> : <div className="products">{wishlist.map(item => {
            const product = products.find(p => p.id === item.id)
            return product ? productCard(product) : null
          })}</div>}
          <button className="checkout-button" onClick={() => setPage('home')}>Continue Shopping ♡</button>
        </section>
      )}

      {page === 'cart' && (
        <section className="cart-section">
          <h1>♡ Your Shopping Cart</h1>
          {cart.length === 0 ? <h2>Your cart is empty!</h2> : (
            <>
              {cart.map(item => {
                const available = Number(stock[item.id] ?? 10)
                return (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />
                    <div><h3>{item.name}</h3><p>₹{item.price} each</p><p>Subtotal: ₹{item.price * item.quantity}</p><p className={available <= 3 ? 'stock-low' : 'stock-in'}>{available === 0 ? 'Out of Stock' : `${available} available`}</p></div>
                    <div className="quantity-control"><button onClick={() => updateQuantity(item.id, -1)}>−</button><span>{item.quantity}</span><button disabled={item.quantity >= available} onClick={() => updateQuantity(item.id, 1)}>+</button></div>
                    <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                )
              })}
              <h2>Total Amount: ₹{total}</h2>
              <h3>Total Items: {cartCount}</h3>
              <button className="checkout-button" onClick={openCheckout}>Buy Now ♡</button>
            </>
          )}
          <button className="remove-button" onClick={() => setPage('home')}>← Continue Shopping</button>
        </section>
      )}

      {page === 'checkout' && (
        <section className="checkout-form">
          <h2>♡ Checkout</h2>
          <form onSubmit={placeOrder}>
            <input value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} placeholder="Your Full Name" required />
            <input type="email" value={customer.email} onChange={e => setCustomer({ ...customer, email: e.target.value })} placeholder="Your Email Address" required />
            <input type="tel" value={customer.mobile} onChange={e => setCustomer({ ...customer, mobile: e.target.value })} placeholder="Mobile Number" pattern="[0-9]{10}" maxLength="10" required />
            <textarea value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} placeholder="Enter Delivery Address" required />
            <h3>Select Payment Method 💳</h3>
            <select value={customer.payment} onChange={e => setCustomer({ ...customer, payment: e.target.value })}>
              <option value="Cash on Delivery">Cash on Delivery</option><option value="UPI">UPI Payment</option><option value="Credit/Debit Card">Credit/Debit Card</option>
            </select>
            <div className="coupon-box">
              <h3>🎁 Have a Discount Coupon?</h3><p>Apply your favourite coupon and save money!</p>
              <div className="coupon-input">
                <input value={couponCode} onChange={e => { setCouponCode(e.target.value); setAppliedCoupon(null); setCouponMessage(''); setCouponError(false) }} placeholder="Enter coupon code" />
                <button type="button" className="apply-coupon" onClick={applyCoupon}>Apply</button>
              </div>
              {couponMessage && <p className={couponError ? 'coupon-error' : 'coupon-success'}>{couponMessage}</p>}
              {appliedCoupon && <button type="button" className="remove-coupon" onClick={removeCoupon}>Remove Coupon</button>}
              <div className="available-coupons"><h4>Available Coupons 💗</h4><p><strong>PINK10</strong> – Get 10% OFF</p><p><strong>WELCOME20</strong> – Get 20% OFF</p><p><strong>SAVE50</strong> – Get ₹50 OFF</p></div>
            </div>
            <div className="price-summary">
              <h3>Order Summary ♡</h3><p>Original Price: <strong>₹{total}</strong></p><p className="discount-line">Discount: <strong>-₹{discount}</strong></p>
              {appliedCoupon && <p>Coupon Applied: <strong>{appliedCoupon.code}</strong></p>}
              <div className="final-total"><h2>Final Total: ₹{finalTotal}</h2></div>
            </div>
            <button className="checkout-button" type="submit">Place Order ♡</button>
          </form>
          <button className="remove-button" onClick={() => setPage('cart')}>← Back to Cart</button>
        </section>
      )}

      {page === 'orders' && (
        <section className="cart-section orders-page">
          <h1>📦 My Orders</h1>
          {orders.length === 0 ? <h2>No orders yet! 💗</h2> : orders.map(order => (
            <div className="cart-item order-card" key={order.id}>
              <div className="order-card-content">
                <h3>Order ID: {order.id}</h3>
                <p>Customer: {order.name}</p>
                <p>Email: {order.email || 'Not provided'}</p>
                <p>Mobile: {order.mobile}</p>
                <p>Address: {order.address}</p>
                <p>Date: {order.date}</p>
                <p>Payment: {order.payment}</p>
                <p><strong>Order Status:</strong> {order.status}</p>

                <OrderTimeline status={order.status} />

                <h4>Original Price: ₹{order.originalTotal ?? order.total}</h4>
                <p>Coupon: {order.coupon || 'No Coupon'}</p>
                <p>Discount: ₹{order.discount || 0}</p>
                <h3>Total: ₹{order.total}</h3>
                <h4>Products:</h4>
                {order.items.map(item => <p key={item.id}>{item.name} × {item.quantity}</p>)}

                <button
                  className="checkout-button"
                  style={{ margin: '12px 0' }}
                  onClick={() => downloadInvoice(order)}
                >
                  🧾 Download Invoice (PDF)
                </button>

                <div style={{ marginTop: '15px', padding: '14px', background: '#fff0f6', borderRadius: '12px' }}>
                  <h4 style={{ color: '#c2185b' }}>Order Cancellation & Return</h4>
                  {['Order Placed', 'Confirmed', 'Packed'].includes(order.status) && (
                    <button className="remove-button" onClick={() => cancelOrder(order.id)}>Cancel Order</button>
                  )}
                  {order.status === 'Delivered' && (!order.returnStatus || order.returnStatus === 'Not Requested') && (
                    <button className="checkout-button" onClick={() => requestReturn(order.id)}>Request Return</button>
                  )}
                  {order.status === 'Cancelled' && <p style={{ color: '#c62828', fontWeight: 'bold' }}>This order has been cancelled.</p>}
                  {order.returnStatus && order.returnStatus !== 'Not Requested' && (
                    <>
                      <p><strong>Return Status:</strong> {order.returnStatus}</p>
                      <p><strong>Return Reason:</strong> {order.returnReason}</p>
                    </>
                  )}
                  {order.status === 'Delivered' && (!order.returnStatus || order.returnStatus === 'Not Requested') && (
                    <p style={{ fontSize: '13px' }}>You can request a return for this delivered order.</p>
                  )}
                </div>
              </div>
            </div>
          ))}
          <button className="checkout-button" onClick={() => setPage('account')}>Back to My Account ♡</button>
        </section>
      )}

      {page === 'success' && orderDetails && (
        <section className="success-message">
          <h1>🎉 Order Placed Successfully!</h1>
          <h2>Thank you, {orderDetails.name}! 💗</h2>
          <p>Order ID: {orderDetails.id}</p>
          <p>Original Price: ₹{orderDetails.originalTotal}</p>
          <p>Coupon: {orderDetails.coupon}</p>
          <p>Discount: ₹{orderDetails.discount}</p>
          <h2>Final Amount: ₹{orderDetails.total}</h2>
          <p>Payment: {orderDetails.payment}</p>
          <h3>We hope you love your purchase! ♡</h3>

          <button className="checkout-button" onClick={() => downloadInvoice(orderDetails)}>
            🧾 Download Invoice (PDF)
          </button>
          <button className="checkout-button" onClick={() => setPage('orders')}>Track My Order 📦</button>
          <button className="remove-button" onClick={() => setPage('account')}>Go to My Account ♡</button>
          <button className="remove-button" onClick={() => setPage('home')}>Continue Shopping</button>
        </section>
      )}

      {page === 'admin' && (
        <section className="admin-container">
          <div className="admin-heading">
            <div><p className="admin-subtitle">PINK PARADISE MANAGEMENT</p><h1>Admin Dashboard ♡</h1><p>Manage your store, products, inventory and orders.</p></div>
            <button className="checkout-button" onClick={() => setPage('home')}>View Store →</button>
          </div>

          <div className="admin-stats">
            <div className="admin-stat-card"><span>🛍️</span><p>Total Products</p><h2>{products.length}</h2></div>
            <div className="admin-stat-card"><span>📦</span><p>Total Orders</p><h2>{orders.length}</h2></div>
            <div className="admin-stat-card"><span>💰</span><p>Total Revenue</p><h2>₹{totalRevenue}</h2></div>
            <div className="admin-stat-card"><span>⚠️</span><p>Low / Out of Stock</p><h2>{lowStockCount}</h2></div>
          </div>

          <div className="admin-tabs">
            <button className={adminTab === 'dashboard' ? 'active-admin-tab' : ''} onClick={() => setAdminTab('dashboard')}>📊 Overview</button>
            <button className={adminTab === 'products' ? 'active-admin-tab' : ''} onClick={() => setAdminTab('products')}>🛍️ Products</button>
            <button className={adminTab === 'add' ? 'active-admin-tab' : ''} onClick={() => { setEditingProductId(null); setProductForm(emptyProduct); setAdminTab('add') }}>➕ Add Product</button>
            <button className={adminTab === 'orders' ? 'active-admin-tab' : ''} onClick={() => setAdminTab('orders')}>📦 Manage Orders</button>
          </div>

          {adminTab === 'dashboard' && (
            <div className="admin-panel">
              <h2>Store Overview 💗</h2><p>Welcome to your Pink Paradise store management panel.</p>
              <div className="admin-overview-grid">
                <div className="admin-overview-card">
                  <h3>Recent Orders</h3>
                  {orders.length === 0 ? <p>No orders received yet.</p> : orders.slice(0, 5).map(order => (
                    <div className="admin-recent-order" key={order.id}><div><strong>{order.name}</strong><p>{order.id}</p></div><div><strong>₹{order.total}</strong><p>{order.status}</p></div></div>
                  ))}
                  <button className="checkout-button" onClick={() => setAdminTab('orders')}>View All Orders</button>
                </div>
                <div className="admin-overview-card">
                  <h3>Inventory Alerts</h3>
                  {products.filter(p => Number(stock[p.id] ?? 10) <= 3).length === 0 ? <p>All products have sufficient stock! 💗</p> : products.filter(p => Number(stock[p.id] ?? 10) <= 3).map(product => (
                    <div className="admin-alert" key={product.id}><span>{product.name}</span><strong>{Number(stock[product.id] ?? 10) === 0 ? 'Out of Stock' : `${stock[product.id]} left`}</strong></div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {adminTab === 'products' && (
            <div className="admin-panel">
              <div className="admin-panel-heading">
                <div><h2>Manage Products</h2><p>Add, edit, delete and update your store inventory.</p></div>
                <button className="checkout-button" onClick={() => { setEditingProductId(null); setProductForm(emptyProduct); setAdminTab('add') }}>+ Add Product</button>
              </div>
              <input className="admin-search" placeholder="Search products..." value={adminSearch} onChange={e => setAdminSearch(e.target.value)} />
              <div className="admin-product-list">
                {adminProducts.length === 0 ? <p>No matching products found.</p> : adminProducts.map(product => (
                  <div className="admin-product-row" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <div className="admin-product-info"><h3>{product.name}</h3><p>{product.category}</p><strong>₹{product.price}</strong><p className={stockClass(product)}>{stockLabel(product)}</p></div>
                    <div className="admin-stock-editor"><label>Stock Quantity</label><input type="number" min="0" value={stock[product.id] ?? 10} onChange={e => updateAdminStock(product.id, e.target.value)} /></div>
                    <div className="admin-product-actions"><button className="admin-edit-button" onClick={() => editProduct(product)}>✏️ Edit</button><button className="admin-delete-button" onClick={() => deleteProduct(product.id)}>🗑️ Delete</button></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {adminTab === 'add' && (
            <div className="admin-panel admin-form-panel">
              <h2>{editingProductId !== null ? '✏️ Edit Product' : '➕ Add New Product'}</h2>
              <p>Fill in the details below to manage your store collection.</p>
              <form className="admin-product-form" onSubmit={saveProduct}>
                <label>Product Name</label>
                <input value={productForm.name} onChange={e => setProductForm({ ...productForm, name: e.target.value })} placeholder="Example: Beautiful Pink Handbag" required />
                <label>Product Price (₹)</label>
                <input type="number" min="1" value={productForm.price} onChange={e => setProductForm({ ...productForm, price: e.target.value })} placeholder="Enter price" required />
                <label>Product Category</label>
                <select value={productForm.category} onChange={e => setProductForm({ ...productForm, category: e.target.value })}><option value="Handbags">Handbags</option><option value="Accessories">Accessories</option><option value="Footwear">Footwear</option><option value="Clothing">Clothing</option></select>
                <label>Product Description</label>
                <textarea rows="4" value={productForm.description} onChange={e => setProductForm({ ...productForm, description: e.target.value })} placeholder="Describe your product..." required />
                <label>Product Image URL</label>
                <input type="url" value={productForm.image} onChange={e => setProductForm({ ...productForm, image: e.target.value })} placeholder="Paste an image URL" required />
                <label>Available Stock</label>
                <input type="number" min="0" step="1" value={productForm.stock} onChange={e => setProductForm({ ...productForm, stock: e.target.value })} required />
                {productForm.image && <div className="admin-image-preview"><p>Image Preview</p><img src={productForm.image} alt="Product preview" onError={e => { e.currentTarget.style.display = 'none' }} /></div>}
                <div className="admin-form-buttons">
                  <button className="checkout-button" type="submit">{editingProductId !== null ? '💗 Save Changes' : '➕ Add Product'}</button>
                  <button type="button" className="remove-button" onClick={() => { setProductForm(emptyProduct); setEditingProductId(null); setAdminTab('products') }}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          {adminTab === 'orders' && (
            <div className="admin-panel">
              <h2>Manage Customer Orders 📦</h2><p>View orders, update delivery status and manage return requests.</p>
              {orders.length === 0 ? <div className="admin-empty"><h3>No customer orders yet!</h3><p>Orders placed by customers will appear here.</p></div> : orders.map(order => (
                <div className="admin-order-card" key={order.id}>
                  <div className="admin-order-heading"><div><h3>{order.id}</h3><p>{order.date}</p></div><strong>₹{order.total}</strong></div>
                  <div className="admin-order-details">
                    <p><strong>Customer:</strong> {order.name}</p><p><strong>Email:</strong> {order.email}</p><p><strong>Mobile:</strong> {order.mobile}</p><p><strong>Address:</strong> {order.address}</p><p><strong>Payment:</strong> {order.payment}</p><p><strong>Coupon:</strong> {order.coupon}</p>
                  </div>
                  <h4>Ordered Products</h4>
                  {order.items.map(item => <p key={item.id}>{item.name} × {item.quantity} — ₹{item.price * item.quantity}</p>)}

                  <button
                    className="checkout-button"
                    style={{ margin: '12px 0' }}
                    onClick={() => downloadInvoice(order)}
                  >
                    🧾 Download Invoice
                  </button>

                  <div className="admin-order-status">
                    <label>Update Order Status</label>
                    <select value={order.status} onChange={e => updateOrderStatus(order.id, e.target.value)}>
                      <option value="Order Placed">Order Placed</option><option value="Confirmed">Confirmed</option><option value="Packed">Packed</option><option value="Shipped">Shipped</option><option value="Out for Delivery">Out for Delivery</option><option value="Delivered">Delivered</option><option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div style={{ marginTop: '18px', padding: '15px', background: '#fff0f6', borderRadius: '12px' }}>
                    <h3 style={{ color: '#c2185b' }}>Return Management</h3>
                    <p><strong>Return Status:</strong> {order.returnStatus || 'Not Requested'}</p>
                    {order.returnReason && <p><strong>Customer's Reason:</strong> {order.returnReason}</p>}
                    {order.returnStatus === 'Requested' ? (
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                        <button className="checkout-button" onClick={() => updateReturnStatus(order.id, 'Approved')}>Approve Return</button>
                        <button className="remove-button" onClick={() => updateReturnStatus(order.id, 'Rejected')}>Reject Return</button>
                      </div>
                    ) : order.returnStatus === 'Approved' ? (
                      <p style={{ color: 'green', fontWeight: 'bold' }}>Return approved. Stock has been restored.</p>
                    ) : order.returnStatus === 'Rejected' ? (
                      <p style={{ color: '#c62828', fontWeight: 'bold' }}>Return request rejected.</p>
                    ) : (
                      <p style={{ fontSize: '13px' }}>No return request for this order.</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          <button className="remove-button admin-back-button" onClick={() => setPage('home')}>← Back to Shopping</button>
        </section>
      )}

      <footer>
        <p>Made with ♡ for beautiful souls</p>
        <p>Pink Paradise © 2026</p>
      </footer>
    </div>
  )
}

export default App
