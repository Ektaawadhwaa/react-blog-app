import { Button, Container } from "../components";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"
import service from "../appwrite/config";
import parse from "html-react-parser"
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null)
    const { slug } = useParams()
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)
    const isAuthor = (post && userData) ? post.UserId === userData.$id : false

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((data) => {
                if (data) {
                    setPost(data)
                } else {
                    navigate("/")
                }
            })
        } else {
            navigate("/")
        }
    }, [slug, navigate])

    const deletePost = async () => {
        const status = await service.deletePost(post.$id);
        if (status) {
            if (post.featuredImage) {
                await service.deleteFile(post.featuredImage);
            }
            navigate("/");
        }
    };

    if (!post) {
        return (
            <div className="py-24 text-center">
                <p className="font-mono text-sm text-ink-faint">Loading post…</p>
            </div>
        )
    }

    return (
        <div className="py-10 sm:py-14">
            <Container>
                <div className="max-w-3xl mx-auto">
                    <Link
                        to="/all-posts-container"
                        className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-pine transition-colors duration-200 mb-6"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to posts
                    </Link>

                    <span className="font-mono text-xs text-clay">/post/{post.$id}</span>
                    <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold leading-tight text-ink">
                        {post.title}
                    </h1>

                    {isAuthor && (
                        <div className="flex items-center gap-3 mt-5">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button variant="secondary" size="sm">Edit</Button>
                            </Link>
                            <Button variant="danger" size="sm" onClick={deletePost}>
                                Delete
                            </Button>
                        </div>
                    )}

                    {post.featuredImage && (
                        <div className="w-full mt-8 mb-10 rounded-2xl overflow-hidden border border-hairline">
                            <img
                                src={service.getFilePreview(post.featuredImage)}
                                alt={post.title}
                                className="w-full h-auto"
                            />
                        </div>
                    )}

                    <div className="browser-css">
                        {parse(post.content)}
                    </div>
                </div>
            </Container>
        </div>
    )
}
