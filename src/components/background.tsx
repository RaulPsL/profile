// Fondo de olas con degradado. Va fijo detrás de todo el contenido.
// Los estilos (bg-layer, wave-layer, animate-wave-*, animate-bob-*) están en styles.css.

const D1 = "M0 70 C240 0 480 0 720 70 S1200 140 1440 70 L1440 220 L0 220Z";
const D2 = "M0 60 C180 130 540 130 720 60 S1260 -10 1440 60 L1440 220 L0 220Z";

const layers = [
    {
        box: "top-[2vh] h-[300px] opacity-50 animate-bob-1",
        wave: "animate-wave-1",
        path: D1,
        colors: ["--color-wave-blue", "--color-wave-violet", "--color-wave-cyan"],
    },
    {
        box: "top-[27vh] h-[260px] opacity-40 animate-bob-2",
        wave: "animate-wave-2",
        path: D2,
        colors: ["--color-wave-teal", "--color-wave-emerald", "--color-wave-royal"],
    },
    {
        box: "top-[52vh] h-[320px] opacity-40 animate-bob-3",
        wave: "animate-wave-3",
        path: D1,
        colors: ["--color-wave-indigo", "--color-wave-plum", "--color-wave-navy"],
    },
    {
        box: "top-[76vh] h-[280px] opacity-50 animate-bob-4",
        wave: "animate-wave-4",
        path: D2,
        colors: ["--color-wave-forest", "--color-wave-sky", "--color-wave-purple"],
    },
];

export function WaveBackground() {
    return (
        <div className="bg-layer" aria-hidden="true">
            {layers.map((l, i) => {
                const [a, b, c] = l.colors;
                const id = `wave-gradient-${i}`;
                return (
                    <div key={id} className={`wave-layer motion-reduce:animate-none ${l.box}`}>
                        <svg viewBox="0 0 2880 220" preserveAspectRatio="none" className={`${l.wave} motion-reduce:animate-none`}>
                            <defs>
                                <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0" style={{ stopColor: `var(${a})` }} />
                                    <stop offset="0.33" style={{ stopColor: `var(${b})` }} />
                                    <stop offset="0.66" style={{ stopColor: `var(${c})` }} />
                                    <stop offset="1" style={{ stopColor: `var(${a})` }} />
                                </linearGradient>
                            </defs>
                            <path d={l.path} fill={`url(#${id})`} />
                            <path d={l.path} transform="translate(1440 0)" fill={`url(#${id})`} />
                        </svg>
                    </div>
                );
            })}
        </div>
    );
}
