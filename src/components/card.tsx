import type { Project } from "../types/projects";
import type { Stack } from "../types/stack";

// Lista de tools como chips: se ajustan en varias filas y se pegan al fondo de la card
export function ToolList({ tools }: { tools: string[] }) {
    return (
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
            {
                tools.map((t, index) => (
                    <span
                        className="chip inline-flex items-center gap-2 capitalize transition-colors hover:border-accent hover:text-accent"
                        key={index}
                    >
                        <span className="size-1.5 rounded-full bg-accent" />
                        {t}
                    </span>
                ))
            }
        </div>
    );
}

export function SectionCardStack({ cardList }: { cardList: Stack[] }) {
    return (
        <section className="grid grid-cols-4 grid-rows-2     gap-2 space-x-4">
            {
                cardList.map((c, index) => (
                    <div className="flex flex-col gap-2 m-4 text-start rounded-2xl border p-6 border-accent bg-card-top" key={index}>
                        <h2 className="text-xl font-bold font-sans">
                            {c.title}
                        </h2>
                        <desc className="font-light font-sans text-gray-400">
                            {c.description}
                        </desc>
                        <ToolList tools={c.tools} />
                    </div>
                ))
            }
        </section>
    );
}

export function SectionCardProjects({ cardList }: { cardList: Project[] }) {
    return (
        <section className="flex flex-col space-y-4">
            {
                cardList.map((c, index) => (
                    <div className="flex flex-col space-y-2 border rounded-2xl p-4 border-accent bg-card-top" key={index}>
                        <p className="font-mono text-sm text-accent">{c.summary}</p>
                        <h2 className="text-3xl font-bold font-sans">{c.title}</h2>
                        <text className="font-sans text-gray-400">{c.description}</text>
                        <a href={c.url} className="font-mono text-accent">Ver resumen extenso </a>
                    </div>
                ))
            }
        </section>
    );
}
