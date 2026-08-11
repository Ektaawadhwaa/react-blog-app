import { useEffect, useState } from "react";
import { Container, PostForm } from "../components";
import service from "../appwrite/config";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function EditPost() {
    const userData = useSelector((state) => state.auth.userData);
    const authStatus = useSelector((state) => state.auth.status);

    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!slug) {
            navigate("/all-posts-container");
            return;
        }

        service.getPost(slug).then((post) => {
            if (post) {
                setPost(post);
            } else {
                navigate("/all-posts-container");
            }
        });
    }, [slug, navigate]);

    useEffect(() => {
        if (!authStatus) {
            navigate("/login");
            return;
        }

        if (post && userData && post.UserId !== userData.$id) {
            navigate("/all-posts-container");
        }
    }, [authStatus, post, userData, navigate]);

    if (!post) {
        return (
            <div className="py-24 text-center">
                <p className="font-mono text-sm text-ink-faint">Loading post…</p>
            </div>
        );
    }

    if (!userData || post.UserId !== userData.$id) {
        return null;
    }

    return (
        <div className="py-10 sm:py-14">
            <Container>
                <PostForm post={post} />
            </Container>
        </div>
    );
}
