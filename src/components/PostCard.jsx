import service from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
    return (
        <Link to={`/post/${$id}`} className="group block h-full">
            <div className="h-full flex flex-col bg-white rounded-2xl border border-hairline overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300">
                <div className="w-full aspect-[4/3] overflow-hidden bg-paper-dim">
                    {featuredImage ? (
                        <img
                            src={service.getFilePreview(featuredImage)}
                            alt={title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-ink-faint text-sm font-mono">
                            no image
                        </div>
                    )}
                </div>
                <div className="p-5 flex flex-col gap-1.5 flex-1">
                    <span className="font-mono text-xs text-pine/70 truncate">
                        /post/{$id}
                    </span>
                    <h2 className="font-display text-lg font-semibold leading-snug text-ink line-clamp-2 group-hover:text-pine transition-colors duration-200">
                        {title}
                    </h2>
                </div>
            </div>
        </Link>
    )
}
export default PostCard
