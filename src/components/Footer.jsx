import { Link } from "react-router-dom"
import Container from "./Container/Container"
import Logo from "./Logo"

function Footer() {
    return (
        <footer className="border-t border-hairline mt-24">
            <Container>
                <div className="py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <Link to="/" className="flex items-center gap-2.5">
                        <Logo width="26px" />
                        <span className="text-sm text-ink-soft">
                            © {new Date().getFullYear()} built with care.
                        </span>
                    </Link>
                    <nav className="flex items-center gap-6 text-sm text-ink-soft">
                        <Link to="/" className="hover:text-ink transition-colors">Home</Link>
                        <Link to="/all-posts-container" className="hover:text-ink transition-colors">Posts</Link>
                    </nav>
                </div>
            </Container>
        </footer>
    )
}
export default Footer
