import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase/config'

const Header = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        navigate('/login', { replace: true })
      })
      .catch(err => alert(err.message))
  }

  return (
    <div>
      <div className="container-fluid p-0 nav-bar">
        <nav className="navbar navbar-expand-lg bg-none navbar-dark py-3">

          <Link to="/" className="navbar-brand px-lg-4 m-0">
            <h1 className="m-0 display-4 text-uppercase text-white">KOPPEE</h1>
          </Link>

          <button
            type="button"
            className="navbar-toggler"
            data-toggle="collapse"
            data-target="#navbarCollapse"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div
            className="collapse navbar-collapse justify-content-between"
            id="navbarCollapse"
          >
            <div className="navbar-nav ml-auto p-4 align-items-lg-center">

              <Link to="/" className="nav-item nav-link active">Home</Link>
              <Link to="/about" className="nav-item nav-link">About</Link>
              <Link to="/service" className="nav-item nav-link">Service</Link>
              <Link to="/menu" className="nav-item nav-link">Menu</Link>

              

              <Link to="/contact" className="nav-item nav-link">Contact</Link>

              
              <button
                onClick={handleLogout}
                className="nav-item nav-link btn btn-link text-white ml-lg-3"
                style={{ textDecoration: 'none' }}
              >
                Logout
              </button>

            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default Header
