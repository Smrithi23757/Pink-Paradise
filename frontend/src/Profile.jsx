
import { useState, useEffect } from 'react'
import './Profile.css'

function Profile() {
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('profile') || '{}')
    setProfile({
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      address: data.address || ''
    })
  }, [])

  function handleChange(e) {
    setProfile({ ...profile, [e.target.name]: e.target.value })
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    localStorage.setItem('profile', JSON.stringify(profile))
    setSaved(true)
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-icon">👩🏻</div>
        <h1>My Account</h1>
        <p className="profile-subtitle">Your Pink Paradise profile</p>

        <form onSubmit={handleSave}>
          <label>Full Name</label>
          <input
            name="name"
            value={profile.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            value={profile.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            name="phone"
            value={profile.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />

          <label>Delivery Address</label>
          <textarea
            name="address"
            value={profile.address}
            onChange={handleChange}
            placeholder="Enter your full address"
            rows="4"
            required
          />

          <button type="submit">Save Profile 💗</button>
        </form>

        {saved && <p className="profile-success">Profile saved successfully! 💕</p>}
      </div>
    </div>
  )
}

export default Profile
