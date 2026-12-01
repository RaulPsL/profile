export function Header() {
    return (
        <header className="flex flex-row sticky top-0 z-50 border-b mx-6 p-5 justify-between font-mono border-muted bg-ink/80 backdrop-blur-md">
            <p className="text-accent">~/rlp</p>
            <div className="flex flex-row space-x-6 text-muted">
                <a href="">Stack</a>
                <a href="">Proyectos</a>
                <a href="">Contacto</a>
            </div>
        </header>
    );
}