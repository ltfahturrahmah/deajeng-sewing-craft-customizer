import Header from "./components/Header";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Main Atelier Grid: 1 kolom di HP/Tablet, 3 kolom di Desktop */}
      <main className="mx-auto mb-12 mt-5 grid max-w-[1240px] grid-cols-1 items-start gap-5 px-4 lg:grid-cols-[310px_minmax(320px,1fr)_360px]">

        {/* KIRI: Panel Mesin Kasir (Sticky di Desktop, urutan ke-3 di Mobile) */}
        <aside className="order-3 rounded-[20px] border-2 border-gold bg-gradient-to-b from-[#5A1622] to-[#3E0E17] p-5 text-ivory shadow-heritageMd lg:sticky lg:top-[86px] lg:order-1">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-display text-sm uppercase tracking-wider text-gold-light">
              Mesin Kasir Atelier
            </span>
            <span className="text-xs text-gold-light">IDR (Rp)</span>
          </div>
          <div className="rounded-xl border-2 border-gold-dark bg-[#1A1412] p-3.5 text-right">
            <p className="text-[10px] uppercase tracking-widest text-gold">
              Total Estimasi
            </p>
            <p className="text-2xl font-bold text-[#F7E4B4]">Rp 450.000</p>
          </div>
          <p className="mt-3 text-center text-xs text-gold-light/80">
            Slot komponen struk & tombol checkout
          </p>
        </aside>

        {/* TENGAH: Panggung Pratinjau Tas (Urutan ke-1 di Mobile) */}
        <section className="order-1 flex flex-col items-center rounded-heritage border border-borderHeritage bg-gradient-to-b from-paper to-[#F7EFE4] p-5 shadow-heritageSm lg:order-2">
          <div className="mb-3 flex w-full items-center justify-between">
            <span className="rounded-full border border-maroon/20 bg-maroon/10 px-3 py-1 text-xs font-semibold text-maroon">
              Jumputan Prada
            </span>
          </div>
          <div className="grid aspect-square w-full max-w-[420px] place-items-center rounded-[18px] border border-borderHeritage bg-ivory-deep/50 text-center text-sm text-muted">
            <p className="px-6">
              Slot <strong>Atelier Stage</strong>
              <br />
              (Nanti diisi layered bag preview oleh Rinjani)
            </p>
          </div>
        </section>

        {/* KANAN: Rak Pilihan Kustomisasi (Urutan ke-2 di Mobile) */}
        <section className="order-2 rounded-heritage border border-borderHeritage bg-paper p-5 shadow-heritageSm lg:order-3">
          <h2 className="font-display text-base text-maroon-dark">
            Pilihan Kustomisasi
          </h2>
          <p className="mt-2 text-xs text-muted">
            Slot untuk Step 1 (Tas Preset), Step 2 (Add-on), dan Step 3 (Sulam Nama).
          </p>
        </section>

      </main>
    </div>
  );
}
