import { useState } from "react"
import { useNavigate, Link, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"
import { Container, Logo, Logoutbtn } from '../index'

function Header() {
    const authStatus = useSelector((state) => state.auth.status)
    const userData = useSelector((state) => state.auth.userData)
    const navigate = useNavigate()
    const location = useLocation()
    const [menuOpen, setMenuOpen] = useState(false)

    const navItems = [
        { name: "Home", slug: "/", active: true },
        { name: "Login", slug: "/login", active: !authStatus },
        { name: "Signup", slug: "/signup", active: !authStatus },
        { name: "All Posts", slug: "/all-posts-container", active: authStatus },
        { name: "Add post", slug: "/add-post", active: authStatus },
    ]

    const go = (slug) => {
        navigate(slug)
        setMenuOpen(false)
    }

    return (
        <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-hairline">
            <Container>
                <nav className="flex items-center py-3.5">
                    <Link to='/' className="flex items-center gap-2.5 mr-6 shrink-0">
                        <Logo width="34px" />
                        {userData && (
                            <span className="hidden sm:block text-sm text-ink-soft">
                                Welcome, <span className="font-medium text-ink">{userData.name}</span>
                            </span>
                        )}
                    </Link>

                    {/* Desktop nav */}
                    <ul className="hidden md:flex items-center ml-auto gap-1">
                        {navItems.map((item) => item.active && (
                            <li key={item.name}>
                                <button
                                    onClick={() => go(item.slug)}
                                    className={`px-4 py-2 text-sm rounded-full transition-colors duration-200 ${
                                        location.pathname === item.slug
                                            ? "bg-pine-light text-pine font-medium"
                                            : "text-ink-soft hover:text-ink hover:bg-paper-dim"
                                    }`}
                                >
                                    {item.name}
                                </button>
                            </li>
                        ))}
                        {authStatus && (
                            <li>
                                <Link
                                    to="/account"
                                    className="px-4 py-2 text-sm rounded-full text-ink-soft hover:text-ink hover:bg-paper-dim transition-colors duration-200"
                                >
                                    Account
                                </Link>
                            </li>
                        )}
                        {authStatus && (
                            <li className="ml-1">
                                <Logoutbtn />
                            </li>
                        )}
                    </ul>

                    {/* Mobile toggle */}
                    <button
                        className="md:hidden ml-auto p-2 rounded-lg hover:bg-paper-dim transition-colors"
                        onClick={() => setMenuOpen((v) => !v)}
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            {menuOpen ? (
                                <path d="M6 6l12 12M18 6L6 18" />
                            ) : (
                                <path d="M4 7h16M4 12h16M4 17h16" />
                            )}
                        </svg>
                    </button>
                </nav>

                {/* Mobile menu */}
                {menuOpen && (
                    <div className="md:hidden pb-4 animate-fade-up">
                        <ul className="flex flex-col gap-1 border-t border-hairline pt-3">
                            {userData && (
                                <li className="px-3 py-1.5 text-sm text-ink-soft">
                                    Welcome, <span className="font-medium text-ink">{userData.name}</span>
                                </li>
                            )}
                            {navItems.map((item) => item.active && (
                                <li key={item.name}>
                                    <button
                                        onClick={() => go(item.slug)}
                                        className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                                            location.pathname === item.slug
                                                ? "bg-pine-light text-pine font-medium"
                                                : "text-ink-soft hover:bg-paper-dim"
                                        }`}
                                    >
                                        {item.name}
                                    </button>
                                </li>
                            ))}
                            {authStatus && (
                                <li>
                                    <Link
                                        to="/account"
                                        onClick={() => setMenuOpen(false)}
                                        className="block px-3 py-2.5 rounded-lg text-sm text-ink-soft hover:bg-paper-dim"
                                    >
                                        Account
                                    </Link>
                                </li>
                            )}
                            {authStatus && (
                                <li className="px-1 pt-1">
                                    <Logoutbtn />
                                </li>
                            )}
                        </ul>
                    </div>
                )}
            </Container>
        </header>
    )
}
export default Header
