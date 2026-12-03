import type { ReactNode } from "react";

type WindowFrameProps = {
    title: string;
    className?: string;
    children?: ReactNode;
};

export function WindowFrame({ title, className = "", children }: WindowFrameProps) {
    return (
        <div className={`flex w-full flex-col overflow-hidden rounded-2xl border border-accent bg-screen ${className}`}>
            <div className="flex flex-row items-center border-b border-muted bg-screen-bar px-6 py-4">
                <div className="flex flex-row items-center space-x-3">
                    <div className="size-3 rounded-full bg-gray-600" />
                    <div className="size-3 rounded-full bg-gray-600" />
                    <div className="size-3 rounded-full bg-gray-600" />
                </div>
                <p className="ml-8 font-sans text-muted">{title}</p>
            </div>
            <div className="min-h-0 flex-1">{children}</div>
        </div>
    );
}

type MediaProps = {
    src?: string;
    title?: string;
    className?: string;
};

export function VideoCard({ src, title = "Showing", className = "h-96" }: MediaProps) {
    return (
        <WindowFrame title={title} className={className}>
            <video className="size-full bg-screen-body object-cover" src={src || undefined} controls />
        </WindowFrame>
    );
}

export function ImageCard({ src, title = "captura.png", className = "min-h-80" }: MediaProps) {
    return (
        <WindowFrame title={title} className={className}>
            {src ? (
                <img className="size-full bg-screen-body object-cover" src={src} alt={title} />
            ) : (
                <div className="size-full bg-screen-body" />
            )}
        </WindowFrame>
    );
}
