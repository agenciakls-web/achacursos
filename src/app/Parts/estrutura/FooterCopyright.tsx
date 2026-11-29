

function FooterCopyright() {
    return (
        <div className="bg-slate-950">
            <div className="container mx-auto px-4">
                <p className="py-4 text-center text-xs text-slate-300 sm:text-sm">
                    © {new Date().getFullYear()} Acha Cursos. Todos os direitos reservados.
                </p>
            </div>
        </div>
    )
}

export default FooterCopyright
