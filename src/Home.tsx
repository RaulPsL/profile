import { WaveBackground } from "./components/background";
import { SectionCardProjects, SectionCardStack } from "./components/card";
import { Header } from "./components/header";
import { VideoCard, WindowFrame } from "./components/videocard";
import { projects, stacks } from "./data/data";

export default function Home () {
    return (
        <>
            <WaveBackground />
            <div className='relative z-10'>
                <Header />
                <main className='flex flex-col gap-24 p-6 pt-12'>
                    <VideoCard />

                    <section className='grid grid-cols-2 gap-8 items-center justify-center content-center'>
                        <div className='flex flex-col *:mt-4'>
                            <h1 className='text-8xl font-bold font-sans uppercase'>Raul Ledezma Paredes</h1>
                            <article className='text-7xl font-bold font-sans text-muted'>
                                contruyo lo que corre detras.
                            </article>
                            <text className='text-3xl font-sans font-extralight text-gray-300'>
                                Desarrollador backend con Python, TypeScript y Laravel. Despliego y administro servidores, automatizo con DevOps y también entrego interfaces completas como fullstack.
                            </text>
                        </div>
                        <WindowFrame title='Terminal' className='h-full min-h-72' >
                            <textarea className="border-0 w-full h-full"/>
                        </WindowFrame>
                    </section>

                    <section>
                        <p className='text-xl font-mono text-accent'>01 / Stack</p>
                        <h2 className='text-4xl font-bold font-sans my-4'>Languages & Tool</h2>
                        <SectionCardStack cardList={stacks} />
                    </section>

                    <section>
                        <p className='text-xl font-mono text-accent'>02 / Projects</p>
                        <h2 className='text-4xl font-bold font-sans my-4'>Important Project</h2>
                        <SectionCardProjects cardList={projects} />
                    </section>
                </main>
                {/* <Footer/> */}
            </div>
        </>
    );
}