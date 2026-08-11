import React, { useEffect, useState } from 'react';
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

    const myPosts = post.filter((p) => userData && p.UserId === userData.$id);

    return (
        <div className="w-full py-10 sm:py-14">
            <Container>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-8">
                    Your posts
                </h1>

                {loaded && myPosts.length === 0 && (
                    <div className="border border-dashed border-hairline rounded-2xl py-20 text-center">
                        <p className="font-display text-xl text-ink mb-2">No posts yet</p>
                        <p className="text-sm text-ink-soft">Write your first post to see it here.</p>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {myPosts.map((post) => (
                        <PostCard key={post.$id} {...post} />
                    ))}
                </div>
            </Container>
        </div>
    );
}

export default AccountPage;
