export default function Footer() {
    return (
      <footer className="border-t border-white/10 py-6">
        <div className="max-w-6xl mx-auto px-6 text-sm text-grayText flex justify-between">
          <span>© {new Date().getFullYear()} Josh Rompis</span>
          <span>Built with React & Tailwind</span>
        </div>
      </footer>
    );
  }
  