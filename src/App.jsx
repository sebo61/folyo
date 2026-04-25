const projects = [
  { title: "Luna Studio", category: "Brand Identity", year: "2025" },
  { title: "Nara Cafe", category: "Web Design", year: "2024" },
  { title: "Orion App", category: "UI/UX", year: "2024" },
  { title: "Monolith", category: "Landing Page", year: "2023" },
  { title: "Kyra Label", category: "Art Direction", year: "2023" },
  { title: "North Goods", category: "E-commerce", year: "2022" }
];

function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="orb orb-top" />
        <div className="orb orb-bottom" />
      </div>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 sm:px-8">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-muted">
          Freelance
        </span>
        <nav className="hidden gap-8 text-sm text-muted md:flex">
          <a href="#projects" className="hover:text-text transition-colors">
            Projeler
          </a>
          <a href="#about" className="hover:text-text transition-colors">
            Hakkımda
          </a>
          <a href="#contact" className="hover:text-text transition-colors">
            İletişim
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-16 pt-8 sm:px-8 sm:pt-14">
        <section className="reveal grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-line bg-panel px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted">
              Minimal Portfolyo
            </p>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
              Markalara sade ama etkili dijital deneyimler tasarlıyorum.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Ben Deniz, freelance tasarımcı. Web arayüzü, görsel dil ve marka
              deneyimini bir arada ele alarak temiz, hızlı ve unutulmaz
              çalışmalar üretiyorum.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-accent px-6 py-3 text-sm font-medium text-accent transition-transform hover:-translate-y-0.5"
            >
              Proje Konuşalım
            </a>
          </div>
          <div className="rounded-3xl border border-line bg-panel p-6 shadow-card">
            <p className="text-sm uppercase tracking-[0.2em] text-muted">
              Kısa Bilgi
            </p>
            <ul className="mt-4 space-y-3 text-sm text-text">
              <li>8+ yıl dijital tasarım deneyimi</li>
              <li>Uluslararası ve yerel marka projeleri</li>
              <li>UI/UX, art direction, web tasarımı</li>
            </ul>
          </div>
        </section>

        <section id="projects" className="reveal space-y-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold sm:text-4xl">Projeler</h2>
            <span className="text-sm text-muted">Seçilmiş işler</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-2xl border border-line bg-panel p-5 shadow-card transition-transform hover:-translate-y-1"
              >
                <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-black" />
                <div className="mt-4 space-y-1">
                  <h3 className="text-lg font-medium">{project.title}</h3>
                  <p className="text-sm text-muted">{project.category}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted/80">
                    {project.year}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="reveal grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold sm:text-4xl">Hakkımda</h2>
            <p className="leading-relaxed text-muted">
              Tasarım sürecimde sadeliği stratejiyle birleştiriyorum. Her
              projede kullanıcı davranışı, marka tonu ve performans odaklı yapı
              birlikte ele alınıyor.
            </p>
            <p className="leading-relaxed text-muted">
              Amacım estetik olarak güçlü, teknik olarak sürdürülebilir
              arayüzler üretmek ve markaların dijitalde daha net bir karaktere
              sahip olmasını sağlamak.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-panel p-6 shadow-card">
            <h3 className="text-lg font-medium">Uzmanlık Alanları</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {["UI Design", "UX Strategy", "Brand Systems", "Webflow", "Figma"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line px-4 py-2 text-xs uppercase tracking-[0.12em] text-muted"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>
        </section>

        <section id="contact" className="reveal">
          <div className="rounded-3xl border border-line bg-panel p-6 shadow-card sm:p-8">
            <h2 className="text-3xl font-semibold sm:text-4xl">İletişim</h2>
            <p className="mt-3 max-w-xl text-muted">
              Yeni bir marka, ürün ya da kampanya tasarımı için birlikte
              çalışabiliriz. Formu doldur, 24 saat içinde geri dönüş yapayım.
            </p>

            <form className="mt-8 grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-1">
                <span className="mb-2 block text-sm text-muted">İsim</span>
                <input
                  type="text"
                  placeholder="Adınız"
                  className="w-full rounded-xl border border-line bg-black/50 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                />
              </label>
              <label className="sm:col-span-1">
                <span className="mb-2 block text-sm text-muted">E-posta</span>
                <input
                  type="email"
                  placeholder="mail@ornek.com"
                  className="w-full rounded-xl border border-line bg-black/50 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                />
              </label>
              <label className="sm:col-span-2">
                <span className="mb-2 block text-sm text-muted">Mesaj</span>
                <textarea
                  rows="5"
                  placeholder="Projenizden kısaca bahsedin..."
                  className="w-full rounded-xl border border-line bg-black/50 px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                />
              </label>
              <button
                type="submit"
                className="sm:col-span-2 inline-flex w-full items-center justify-center rounded-xl border border-accent bg-accent px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
