interface BannerInfo {
    Title: string
    Description?: string
}

export default function BannerTitle({ Title, Description }: BannerInfo) {
    return (
        <header className="relative mb-8 overflow-hidden rounded-3xl bg-primary px-6 py-10 text-white sm:px-10 md:mb-10 md:py-14">
            <div aria-hidden="true" className="absolute -right-16 -top-24 size-72 rounded-full border-[36px] border-white/10" />
            <div aria-hidden="true" className="absolute -bottom-40 right-1/4 size-72 rounded-full bg-white/5" />
            <div className="relative max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Acha Cursos</p>
                <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">{Title}</h1>
                {Description && <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">{Description}</p>}
            </div>
        </header>
    )
}
