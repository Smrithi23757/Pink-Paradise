
import React from 'react'
import './MyAccount.css'

function MyAccount({ profile, orders, cart, wishlist, setPage }) {
  const customerName = profile?.name || 'Dear Customer'

  return (
    <div className="account-page">
      <div className="account-hero">
        <h1>My Account ♡</h1>
        <h2>Welcome, {customerName}!</h2>
        <p>Your little corner of Pink Paradise 💗</p>
      </div>

      <div className="account-stats">
        <div className="account-stat">
          <span>📦</span>
          <h2>{orders?.length || 0}</h2>
          <p>My Orders</p>
          <button onClick={() => setPage('orders')}>View Orders</button>
        </div>

        <div className="account-stat">
          <span>🛒</span>
          <h2>{cart?.reduce((sum, item) => sum + (item.quantity || 1), 0) || 0}</h2>
          <p>Cart Items</p>
          <button onClick={() => setPage('cart')}>View Cart</button>
        </div>

        <div className="account-stat">
          <span>❤️</span>
          <h2>{wishlist?.length || 0}</h2>
          <p>Wishlist</p>
          <button onClick={() => setPage('wishlist')}>View Wishlist</button>
        </div>
      </div>

      <div className="account-details">
        <h2>Personal Information ♡</h2>
        <p><strong>Name:</strong> {profile?.name || 'Not added yet'}</p>
        <p><strong>Email:</strong> {profile?.email || 'Not added yet'}</p>
        <p><strong>Mobile:</strong> {profile?.mobile || 'Not added yet'}</p>
        <p><strong>Address:</strong> {profile?.address || 'Not added yet'}</p>
        <button onClick={() => setPage('profile')}>Edit My Profile</button>
      </div>

      <div className="account-shortcuts">
        <h2>Quick Access ✨</h2>
        <button onClick={() => setPage('home')}>Continue Shopping</button>
        <button onClick={() => setPage('orders')}>Order History</button>
        <button onClick={() => setPage('wishlist')}>My Wishlist</button>
        <button onClick={() => setPage('cart')}>Shopping Cart</button>
      </div>
    </div>
  )
}

export default MyAccount
