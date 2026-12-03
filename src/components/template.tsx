import type { TemplateProject } from "../types/template";
import { WaveBackground } from "./background";
import { ToolList } from "./card";
import { Header } from "./header";
import { ImageCard, VideoCard } from "./videocard";

export function TemplatePage({ templateProject }: { templateProject: TemplateProject }) {
    const { summary, detail, demo } = templateProject;

    return (
        <>
            <WaveBackground theme={templateProject.theme} />
            <div className="relative z-10">
                <Header />
                <main className="mx-auto flex max-w-7xl flex-col gap-24 p-6 pt-12">

                    {/* Título */}
                    <header className="flex flex-col gap-4">
                        <p className="eyebrow">{`// ${templateProject.header}`}</p>
                        <h1 className="font-sans text-6xl font-bold tracking-tight">{templateProject.title}</h1>
                    </header>

                    <section className="flex flex-wrap items-stretch gap-6">
                        <article className="card-surface min-w-64 max-w-sm flex-1 basis-64">
                            <p className="eyebrow">{summary.header}</p>
                            <h2 className="font-sans text-2xl font-bold">{summary.title}</h2>
                            <p className="font-sans leading-relaxed text-card-text">{summary.description}</p>
                            <ToolList tools={summary.tools} />
                            <a href={summary.url} className="font-mono text-accent">Ver repositorio →</a>
                        </article>
                        <VideoCard title="demo.mp4" src={templateProject.demoUrl} className="aspect-video min-w-0 flex-3 basis-140" />
                    </section>

                    <section className="flex flex-wrap items-stretch gap-6">
                        <ImageCard title="captura.png" src={detail.imageUrl} className="min-h-80 min-w-0 flex-1 basis-96" />
                        <article className="card-surface min-w-80 flex-1 basis-96 p-9">
                            <p className="eyebrow">{detail.header}</p>
                            <h2 className="font-sans text-3xl font-bold tracking-tight">{detail.title}</h2>
                            <p className="font-sans leading-relaxed text-card-text whitespace-pre-line">{detail.description}</p>
                        </article>
                    </section>

                    {/* Recorrido completo: video a todo el ancho */}
                    <section className="flex flex-col gap-6">
                        <div className="flex flex-col gap-3">
                            <p className="eyebrow">{demo.header}</p>
                            <h2 className="font-sans text-4xl font-bold tracking-tight">{demo.title}</h2>
                        </div>
                        <VideoCard title="recorrido.mp4" src={demo.url} className="aspect-video" />
                    </section>
                </main>
            </div>
        </>
    );
}
