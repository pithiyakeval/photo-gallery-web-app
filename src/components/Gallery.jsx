import { useCallback, useMemo, useReducer, useEffect, useState } from 'react'
import useFetchPhotos from '../hooks/useFetchPhotos'
import { favouritesReducer, ACTIONS, loadFavourites, saveFavourites } from '../context/favouritesReducer'
import PhotoCard from './PhotoCard'
import SearchBar from './SearchBar'

function Gallery() {
  const { photos, loading, error } = useFetchPhotos()

  const [favourites, dispatch] = useReducer(favouritesReducer, [])
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false)

  useEffect(() => {
    const saved = loadFavourites()
    if (saved.length > 0) {
      dispatch({ type: ACTIONS.HYDRATE, payload: saved })
    }
  }, [])

  useEffect(() => {
    saveFavourites(favourites)
  }, [favourites])

  const [searchQuery, setSearchQuery] = useState('')

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value)
  }, [])

  const handleToggleFavourite = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE_FAVOURITE, payload: id })
  }, [])

  const filteredPhotos = useMemo(() => {
    let result = photos

    if (showFavouritesOnly) {
      result = result.filter((photo) => favourites.includes(photo.id))
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter((photo) =>
        photo.author.toLowerCase().includes(q)
      )
    }

    return result
  }, [photos, searchQuery, showFavouritesOnly, favourites])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-5">
        <div className="spinner" />
        <p className="text-[#555] text-sm tracking-widest uppercase" style={{ fontFamily: 'var(--font-display)' }}>
          Loading photos…
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 text-center px-4">
        <div className="w-14 h-14 rounded-full bg-rose-500/10 flex items-center justify-center mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
        </div>
        <p className="text-rose-400 font-medium" style={{ fontFamily: 'var(--font-display)' }}>Failed to load photos</p>
        <p className="text-[#555] text-sm max-w-xs">{error}</p>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        <button
          onClick={() => setShowFavouritesOnly((prev) => !prev)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm border transition-all duration-200 whitespace-nowrap ${
            showFavouritesOnly
              ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
              : 'bg-transparent border-[#222] text-[#666] hover:border-[#333] hover:text-[#888]'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={`w-4 h-4 ${showFavouritesOnly ? 'fill-rose-500 stroke-rose-500' : 'fill-none stroke-current'}`} strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
          Favourites
          {favourites.length > 0 && (
            <span className="bg-rose-500/30 text-rose-400 text-xs px-1.5 py-0.5 rounded-full">
              {favourites.length}
            </span>
          )}
        </button>
      </div>

      <p className="text-[#444] text-xs tracking-widest uppercase mb-5" style={{ fontFamily: 'var(--font-display)' }}>
        {filteredPhotos.length} {filteredPhotos.length === 1 ? 'photo' : 'photos'}
        {searchQuery && ` matching "${searchQuery}"`}
      </p>

      {filteredPhotos.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
          <p className="text-[#444] text-lg" style={{ fontFamily: 'var(--font-display)' }}>No photos found</p>
          <p className="text-[#333] text-sm">
            {showFavouritesOnly ? 'You have no favourited photos yet.' : `No authors match "${searchQuery}"`}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFavourited={favourites.includes(photo.id)}
            onToggleFavourite={handleToggleFavourite}
          />
        ))}
      </div>
    </div>
  )
}

export default Gallery