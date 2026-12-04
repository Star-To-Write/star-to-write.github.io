// import { useState } from "react";
import { Share2, Eye, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { Submission } from "@/lib/types";
import Link from "next/link";
import Tags from "./ui/Tags";

export function SubmissionCard({
    title,
    author,
    category,
    slug,
    excerpt,
    images,
    _createdAt,
    stats,
    tags,
}: Submission) {
    const categoryUrl = category?.slug
        ? `/${category.slug}/${slug}`
        : undefined;

    const handleShare = () => {
        // Mock share functionality
        navigator.clipboard.writeText(
            `Check out "${title}" by ${author?.name ?? "an author"} on Star to Write!${categoryUrl ? `\nhttps://startowrite.vercel.dev${categoryUrl}` : ""}`,
        );
        // You could add a toast notification here
        // NOTE: also you can add google and facebook and stuff like that, personally not a fan of it.
    };
    const imageUrl = images?.[0]?.asset?.url ?? null;

    return (
        <div className="group bg-card/40 backdrop-blur-sm border border-border rounded-xl overflow-hidden hover:border-[#d4af37]/50 transition-all duration-300 flex flex-col h-full">
            {/* Image */}
            {imageUrl && (
                <div className="aspect-[16/10] relative overflow-hidden">
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        sizes="(max-width: 768px) 100vw, 40vw"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b132b]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                        <span
                            className="bg-[#d4af37]/90 text-primary-foreground px-3 py-1 rounded-full text-xs uppercase tracking-wider"
                            style={{ fontFamily: "Inter, sans-serif" }}
                        >
                            {category?.title ?? "Uncategorized"}
                        </span>
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-3">
                    <span
                        className="text-xs text-muted-foreground"
                        style={{ fontFamily: "Inter, sans-serif" }}
                    >
                        {new Date(_createdAt).toLocaleDateString()}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Eye size={12} />
                        <span>{stats?.views ?? 0}</span>
                        <MessageCircle size={12} className="ml-2" />
                        <span>{stats?.comments ?? 0}</span>
                    </div>
                </div>

                <div className="mb-3">
                    {tags && tags.length > 0 && <Tags tags={tags} />}
                </div>

                <h3
                    className="text-lg mb-2 text-foreground group-hover:text-primary transition-colors line-clamp-2"
                    style={{ fontFamily: "Georgia, serif" }}
                >
                    {title}
                </h3>

                <p
                    className="text-sm text-muted-foreground mb-3"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    By{" "}
                    {author?.anonymous
                        ? "An Anonymous Writer"
                        : (author?.name ?? "Unknown author")}
                </p>

                <p
                    className="text-sm text-muted-foreground leading-relaxed line-clamp-3 my-4"
                    style={{ fontFamily: "Inter, sans-serif" }}
                >
                    {excerpt}
                </p>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                    <div className="flex items-center gap-4">
                        {/* <button
                            onClick={handleLike}
                            className={`flex items-center gap-2 text-sm transition-colors ${
                                isLiked
                                    ? "text-red-500"
                                    : "text-muted-foreground hover:text-red-500"
                            }`}
                        >
                            <Heart
                                size={16}
                                className={isLiked ? "fill-current" : ""}
                            />
                            <span>{likes}</span>
                        </button> */}
                        {/* 
                        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                            <MessageCircle size={16} />
                            <span>{comments}</span>
                        </button> */}

                        <button
                            onClick={handleShare}
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Share2 size={16} />
                        </button>
                    </div>

                    {categoryUrl && (
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-primary hover:text-primary-foreground hover:bg-primary"
                            style={{ fontFamily: "Inter, sans-serif" }}
                            asChild
                        >
                            <Link href={categoryUrl}>Read More</Link>
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
