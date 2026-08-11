import { useEffect, useState } from "react"
import service from "../appwrite/config"
import { Container, PostCard } from "../components"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

function Home() {
    const [posts, setPosts] = useState([])
    const [loaded, setLoaded] = useState(false)
    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        service.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
            setLoaded(true)
        })
    }, [])

    return (
        <div className="w-full">
            {/* Hero */}
            <section className="border-b border-hairline">
                <Container>
                    <div className="py-16 sm:py-24 max-w-2xl">
                        
                        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold leading-[1.1] text-ink">
                            Writing worth reading, from the field.
                        </h1>
                        <p className="mt-5 text-lg text-ink-soft leading-relaxed">
                            A running journal of engineering decisions, lessons, and the occasional
                            rabbit hole published as they happen.
                        </p>
                        {!authStatus && (
                            <div className="mt-8 flex items-center gap-3">
                                <Link
                                    to="/signup"
                                    className="inline-flex items-center px-5 py-2.5 rounded-lg bg-pine text-paper text-sm font-medium hover:bg-pine-bright transition-colors duration-200 shadow-sm"
                                >
                                    Start reading
                                </Link>
                                <Link
                                    to="/login"
                                    className="inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-medium text-ink-soft hover:text-ink transition-colors duration-200"
                                >
                                    Sign in
                                </Link>
                            </div>
                        )}
                    </div>
                </Container>
            </section>

            {/* Latest posts */}
            <section className="py-14 sm:py-20">
                <Container>
                    <div className="flex items-baseline justify-between mb-8">
                        <h2 className="font-display text-2xl font-semibold text-ink">Latest posts</h2>
                    </div>

                    {loaded && posts.length === 0 && (
                        <div className="border border-dashed border-hairline rounded-2xl py-20 text-center">
                            <p className="font-display text-xl text-ink mb-2">Nothing published yet</p>
                            <p className="text-sm text-ink-soft">
                                {authStatus
                                    ? "Once you publish a post, it'll show up here."
                                    : "Sign in to start reading, or create an account to publish your own."}
                            </p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-up">
                        {posts.map((post) => (
                            <PostCard key={post.$id} {...post} />
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    )
}
export default Home
