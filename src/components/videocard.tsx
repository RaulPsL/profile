import type { ReactNode } from "react";

type WindowFrameProps = {
    title: string;
    className?: string;
    children?: ReactNode;
};

// Ventana con barra superior. Ocupa el mismo ancho que el div que la contiene
// (la barra va en el flujo normal, no en absolute) y el alto lo define className.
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

export function VideoCard({ src }: { src?: string }) {
    return (
        <WindowFrame title="Showing" className="h-96">
            <video className="size-full bg-screen-body object-cover" src={src || undefined} controls />
        </WindowFrame>
    );
}
