const links = [['Work', '/#studyflow'], ['Experience', '/#experience'], ['About', '/#about'], ['All projects', '/work/']];

export default function Header({ home = false }: { home?: boolean }) {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav aria-label="Primary" className="mx-auto flex w-[min(100%-2.5rem,84rem)] items-center justify-between gap-6 py-5">
        <a href={home ? '#top' : '/'} style={{ fontFamily: 'Danfo, serif' }} className="text-[1.7rem] leading-none">Afolabi Peter</a>
        <ul className="hidden items-center gap-7 font-semibold md:flex">
          {links.map(([t, h]) => <li key={t}><a className="underline-offset-8 hover:underline decoration-2" href={h}>{t}</a></li>)}
          <li><a href="/#contact" className="btn btn-primary">Email me</a></li>
        </ul>
        <a href="/work/" className="font-semibold underline underline-offset-4 md:hidden">Projects</a>
      </nav>
    </header>
  );
}
