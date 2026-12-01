import type { Project } from "../types/projects";
import type { Stack } from "../types/stack";

export function SectionCardStack({ cardList }: { cardList: Stack[] }) {
    return (
        <section className="flex flex-row gap-2 space-x-4">
            {
                cardList.map((c) => (
                    <div className="flex flex-col gap-2 m-4 text-start">
                        <title>
                            {c.title}
                        </title>
                        <desc>
                            {c.description}
                        </desc>
                        <div>
                            {
                                c.tools.map((t) => (
                                    <p className="border-2 rounded-25 capitalize m-2">
                                        {t}
                                    </p>
                                ))
                            }
                        </div>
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
                cardList.map((c) => (
                    <div className="flex flex-col space-y-2 border-2 rounded-md p-4">
                        <p>{c.summary}</p>
                        <h2>{c.title}</h2>
                        <text>{c.description}</text>
                        <link href={c.url}>Ver resumen extenso </link>
                    </div>
                ))
            }
        </section>
    );
}