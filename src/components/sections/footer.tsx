export function Footer() {
  return (
    <footer className="py-8 text-center text-[#8888a0] text-sm border-t border-white/5">
      &copy; {new Date().getFullYear()} 배준경 · <a href="/rss.xml" className="hover:text-white">RSS</a>
    </footer>
  );
}
