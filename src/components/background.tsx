import type { ProjectTheme } from "../types/template";

// Fondo de olas con degradado. Va fijo detrás de todo el contenido.
// Los estilos (bg-layer, wave-layer, animate-wave-*, animate-bob-*) están en styles.css.
// theme: "default" (colores variados), "python", "node" o "laravel".

const D1 = "M0 70 C240 0 480 0 720 70 S1200 140 1440 70 L1440 220 L0 220Z";
const D2 = "M0 60 C180 130 540 130 720 60 S1260 -10 1440 60 L1440 220 L0 220Z";

type Theme = "default" | ProjectTheme;

const layers = [
    { box: "top-[2vh] h-[300px] animate-bob-1", wave: "animate-wave-1", path: D1, opacity: 0.5 },
    { box: "top-[27vh] h-[260px] animate-bob-2", wave: "animate-wave-2", path: D2, opacity: 0.4 },
    { box: "top-[52vh] h-[320px] animate-bob-3", wave: "animate-wave-3", path: D1, opacity: 0.4 },
    { box: "top-[76vh] h-[280px] animate-bob-4", wave: "animate-wave-4", path: D2, opacity: 0.5 },
];

// Colores del tema por capa (default): uno distinto en cada capa
const defaultColors = [
    ["--color-wave-blue", "--color-wave-violet", "--color-wave-cyan"],
    ["--color-wave-teal", "--color-wave-emerald", "--color-wave-royal"],
    ["--color-wave-indigo", "--color-wave-plum", "--color-wave-navy"],
    ["--color-wave-forest", "--color-wave-sky", "--color-wave-purple"],
];

// Temas por tecnología: 3 colores que se rotan entre las capas
const techColors: Record<ProjectTheme, string[]> = {
    python: ["--color-py-purple", "--color-py-teal", "--color-py-green"],
    node: ["--color-node-white", "--color-node-gray", "--color-node-black"],
    laravel: ["--color-lv-purple", "--color-lv-indigo", "--color-lv-blue"],
};
const rotations = [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
    [0, 2, 1],
];

function layerColors(theme: Theme, i: number) {
    if (theme === "default") return defaultColors[i];
    return rotations[i].map((r) => techColors[theme][r]);
}

export function WaveBackground({ theme = "default" }: { theme?: Theme }) {
    return (
        <div className="bg-layer" aria-hidden="true">
            {layers.map((l, i) => {
                const [a, b, c] = layerColors(theme, i);
                const id = `wave-gradient-${i}`;
                // El gris claro necesita menos opacidad para que el texto se lea bien
                const opacity = theme === "node" ? 0.22 : l.opacity;
                return (
                    <div key={id} style={{ opacity }} className={`wave-layer motion-reduce:animate-none ${l.box}`}>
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
