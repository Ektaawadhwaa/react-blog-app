import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Container, PostCard } from '../components';
import service from '../appwrite/config';

function AccountPage() {
    const userData = useSelector((state) => state.auth.userData);
    const [post, setPost] = useState([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        service.getPosts([]).then((posts) => {
            if (posts) {
                setPost(posts.documents);
            }
            setLoaded(true);
        });
    }, []);

    if (!userData) {
        return (
            <div className="py-24 text-center">
                <p className="font-mono text-sm text-ink-faint">Loading account…</p>
            </div>
        );
    }

    const myPosts = post.filter((p) => p.UserId === userData.$id);
    const publishedCount = myPosts.filter((p) => p.status === "active").length;

    return (
        <Container>
            <div className="py-10 sm:py-14">
                {/* Profile */}
                <div className="flex items-center gap-4 pb-8 mb-8 border-b border-hairline">
                    <div className="w-14 h-14 rounded-full bg-pine-light flex items-center justify-center font-display text-xl font-semibold text-pine shrink-0">
                        {userData.name?.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h1 className="font-display text-2xl font-semibold text-ink">{userData.name}</h1>
                        <p className="text-sm text-ink-soft">{userData.email}</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10 max-w-lg">
                    <div className="bg-white border border-hairline rounded-xl p-4">
                        <p className="text-2xl font-display font-semibold text-ink">{myPosts.length}</p>
                        <p className="text-xs text-ink-soft mt-0.5">Total posts</p>
                    </div>
                    <div className="bg-white border border-hairline rounded-xl p-4">
                        <p className="text-2xl font-display font-semibold text-ink">{publishedCount}</p>
                        <p className="text-xs text-ink-soft mt-0.5">Published</p>
                    </div>
                </div>

                {/* Posts */}
                <h2 className="font-display text-xl font-semibold text-ink mb-5">Your posts</h2>

                {loaded && myPosts.length === 0 && (
                    <div className="border border-dashed border-hairline rounded-2xl py-16 text-center">
                        <p className="font-display text-lg text-ink mb-2">No posts yet</p>
                        <p className="text-sm text-ink-soft">Everything you publish will show up here.</p>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {myPosts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </div>
        </Container>
    );
}

export default AccountPage;
