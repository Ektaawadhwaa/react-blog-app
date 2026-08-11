import { useCallback } from "react";
import { useForm } from "react-hook-form"
import { Button, Input, RTE, Select } from ".."
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import appwriteService from "../../appwrite/config"
import React from "react";
import service from "../../appwrite/config";

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues, formState: { isSubmitting } } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    })
    const navigate = useNavigate()
    const userData = useSelector((state) => state.auth.userData)

    const submit = async (data) => {
    try {
        if (post) {
            // EDIT POST
            const file = data.image?.[0]
                ? await service.uploadFile(data.image[0])
                : null;

            const dbPost = await service.updatePost(post.$id, {
                title: data.title,
                content: data.content,
                status: data.status,
                featuredImage: file ? file.$id : post.featuredImage,
            });

            if (dbPost) {
                // Delete old image only after successful update
                if (file && post.featuredImage) {
                    await service.deleteFile(post.featuredImage);
                }

                navigate(`/post/${dbPost.$id}`);
            }
        } else {
            // CREATE POST
            let featuredImage = "";

            if (data.image?.[0]) {
                const file = await service.uploadFile(data.image[0]);

                if (file) {
                    featuredImage = file.$id;
                }
            }

            const dbPost = await service.createPost({
                title: data.title,
                slug: data.slug,
                content: data.content,
                status: data.status,
                featuredImage,
                UserId: userData.$id,
            });

            if (dbPost) {
                navigate(`/post/${dbPost.$id}`);
            }
        }
    } catch (error) {
        console.error("PostForm :: submit :: error", error);
    }
};

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");
        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });
        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)}>
            <div className="mb-8">
                <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                    {post ? "Edit post" : "Write a new post"}
                </h1>
                <p className="text-sm text-ink-soft mt-1">
                    {post ? "Update your article and republish it." : "Draft your article and publish when ready."}
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                {/* Main column */}
                <div className="lg:w-2/3 bg-white border border-hairline rounded-2xl p-6 sm:p-7 space-y-5">
                    <Input
                        label="Title"
                        placeholder="Give your post a title"
                        {...register("title", { required: true })}
                    />
                    <Input
                        label="Slug"
                        placeholder="auto-generated-from-title"
                        className="font-mono text-sm"
                        {...register("slug", { required: true })}
                    />
                    <RTE
                        label="Content"
                        name="content"
                        control={control}
                        defaultValue={getValues("content")}
                    />
                </div>

                {/* Side column */}
                <div className="lg:w-1/3 space-y-5">
                    <div className="bg-white border border-hairline rounded-2xl p-6 sm:p-7 space-y-5">
                        <div>
                            <Input
                                label="Featured image"
                                type="file"
                                accept="image/png,image/jpg,image/jpeg,image/gif"
                                className="text-sm file:mr-3 file:px-3 file:py-1.5 file:rounded-md file:border-0 file:bg-pine-light file:text-pine file:text-sm file:font-medium file:cursor-pointer cursor-pointer"
                                {...register("image", { required: false })}
                            />
                            {post && (
                                <div className="w-full mt-4 rounded-xl overflow-hidden border border-hairline">
                                    <img
                                        src={appwriteService.getFilePreview(post.featuredImage)}
                                        alt={post.title}
                                        className="w-full aspect-video object-cover"
                                    />
                                </div>
                            )}
                        </div>

                        <Select
                            options={["active", "inactive"]}
                            label="Status"
                            {...register("status", { required: true })}
                        />

             <button
    type="submit"
    disabled={isSubmitting}
    style={{
        width: "100%",
        padding: "12px 20px",
        borderRadius: "8px",
        backgroundColor: "#245C4A",
        color: "#FFFFFF",
        border: "1px solid #245C4A",
        fontSize: "14px",
        fontWeight: "600",
        cursor: isSubmitting ? "not-allowed" : "pointer",
        opacity: isSubmitting ? 0.5 : 1,
    }}
>
    {isSubmitting
        ? "Saving..."
        : post
            ? "Update post"
            : "Publish post"}
</button>
                    </div>
                </div>
            </div>
        </form>
    )
}
