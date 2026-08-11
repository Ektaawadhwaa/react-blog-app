import { useEffect, useState } from 'react';
import authService from '../appwrite/auth';
import service from '../appwrite/config';
import { Container, PostCard } from '../components';

function AllPostContainer() {
    const [posts, setPost] = useState([]);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const usersData = await authService.getAllUsers();
                const postData = await service.getPosts();

                if (usersData && postData) {
                    setUsers(usersData.documents);
                    setPost(postData.documents);
                } else {
                    console.log('Error fetching data');
                }
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="py-10 sm:py-14">
            <Container>
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink mb-10">
                    All authors
                </h1>

                <div className="space-y-12">
                    {users.map((user, index) => {
                        const userPosts = posts.filter((post) => post.UserId === user.userId);
                        if (userPosts.length === 0) return null;

                        return (
                            <div key={user.userId}>
                                <h2 className="font-display text-lg font-semibold text-ink mb-4">
                                    {user.name}&apos;s posts
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                                    {userPosts.map((filteredPost) => (
                                        <PostCard key={filteredPost.$id} {...filteredPost} />
                                    ))}
                                </div>
                                {index < users.length - 1 && (
                                    <hr className="mt-10 border-hairline" />
                                )}
                            </div>
                        );
                    })}
                </div>
            </Container>
        </div>
    );
}

export default AllPostContainer;
