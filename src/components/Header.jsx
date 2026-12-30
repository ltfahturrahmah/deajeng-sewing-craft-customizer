export default function Header() {
    return (
        <header className="sticky top-0 z-30 border-b-[3px] border-gold bg-gradient-to-br from-maroon-dark to-maroon px-5 py-3.5 text-ivory shadow-[0_4px_18px_rgba(75,18,28,0.22)]">
            <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] border-gold bg-gold/15 font-display text-base font-bold text-gold-light">
                        DA
                    </div>
                    <div>
                        <h1 className="font-display text-lg tracking-wide text-paper">
                            De Ajeng Sewing Craft
                        </h1>
                        <p className="text-xs tracking-wide text-gold-light">
                            Palembang Heritage Bag Atelier • Sejak 2016
                        </p>
                    </div>
                </div>
                <span className="whitespace-nowrap rounded-full border border-gold bg-gold/20 px-2.5 py-1 text-[11px] font-semibold text-gold-light">
                    Interactive Atelier
                </span>
            </div>
        </header>
    );
}
