import Gallery from './components/Gallery'

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="border-b border-[#151515] px-6 py-5">
        <h1 className="text-2xl font-bold tracking-tight text-[#f0ece4]" style={{ fontFamily: 'var(--font-display)' }}>
          Lens
        </h1>
        <p className="text-xs text-[#444] mt-0.5 tracking-widest uppercase" style={{ fontFamily: 'var(--font-display)' }}>
          Photo Gallery
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <Gallery />
      </main>
    </div>
  )
}

export default App