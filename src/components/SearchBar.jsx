function SearchBar({ value, onChange }) {
    return (
      <div className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#555]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" />
          </svg>
        </div>
  
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by author…"
          aria-label="Search photos by author name"
          className="w-full bg-[#111] border border-[#222] text-[#e8d5b0] placeholder-[#444] rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:border-[#e8d5b0]/40 focus:ring-1 focus:ring-[#e8d5b0]/20 transition-all duration-200"
          style={{ fontFamily: 'var(--font-body)' }}
        />
  
        {value && (
          <button
            onClick={() => onChange('')}
            aria-label="Clear search"
            className="absolute inset-y-0 right-4 flex items-center text-[#555] hover:text-[#e8d5b0] transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    )
  }
  
  export default SearchBar