import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import './Navbar.css'

function Navbar() {
    const { isAuthenticated, logout } = useAuth()
    const [message, setMessage] = useState('')
    const [language, setLanguage] = useState('EN')

    useEffect(() => {
        if (isAuthenticated) {
            setMessage('')
        }
    }, [isAuthenticated])

    function handleLogout() {
        logout()
        setMessage('You have logged out successfully.')
    }

    return (
        <>
            <nav className="navbar">

                <div className="logo">
                    <Link to="/" className="logo-link">
                        <img
                            src="/images/logo.png"
                            alt="SwimCoach"
                        />
                    </Link>
                </div>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/coaches">Coaches</Link>
                    <Link to="/courses">Courses</Link>
                    <Link to="/pools">Pools</Link>

                    {isAuthenticated && (
                        <>
                            <Link to="/account">My Account</Link>
                            <Link to="/bookings">My Bookings</Link>
                        </>
                    )}

                </div>

                <div className="nav-auth">
                    <div className="language-selector">
                        <button
                            type="button"
                            className={language === 'EN' ? 'language-active' : ''}
                            onClick={() => setLanguage('EN')}
                        >
                            EN
                        </button>

                        <span>|</span>

                        <button
                            type="button"
                            className={language === 'FR' ? 'language-active' : ''}
                            onClick={() => setLanguage('FR')}
                        >
                            FR
                        </button>
                    </div>
                    {isAuthenticated ? (
                        <button
                            type="button"
                            className="login-link"
                            onClick={handleLogout}
                        >
                            Log Out
                        </button>
                    ) : (
                        <>
                            <Link to="/login" className="login-link">
                                Log In
                            </Link>

                            <Link to="/register" className="register-button">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

            </nav>

            {message && (
                <p className="auth-success">{message}</p>
            )}
        </>
    )
}

export default Navbar
