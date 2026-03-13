import { useState } from 'react'

function PhotoCard({ photo, isFavourited, onToggleFavourite }) {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [heartAnimating, setHeartAnimating] = useState(false)

  const imageUrl = `https://picsum.photos/id/${photo.id}/600/400`

  function handleHeartClick() {
    setHeartAnimating(true)
    setTimeout(() => setHeartAnimating(false), 350)
    onToggleFavourite(photo.id)
  }

  return (
    <article className="card-enter group relative overflow-hidden rounded-2xl bg-[#111] border border-[#1e1e1e] hover:border-[#333] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">

      {!imgLoaded && (
        <div className="skeleton aspect-[3/2] w-full" />
      )}

      <img
        src={imageUrl}
        alt={`Photo by ${photo.author}`}
        className={`w-full aspect-[3/2] object-cover transition-all duration-500 group-hover:scale-105 ${
          imgLoaded ? 'opacity-100' : 'opacity-0 absolute inset-0'
        }`}
        onLoad={() => setImgLoaded(true)}
        loading="lazy"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="flex items-center justify-between px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-[#666] mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>
            Author
          </p>
          <p className="text-sm font-medium text-[#e8d5b0] truncate" style={{ fontFamily: 'var(--font-display)' }} title={photo.author}>
            {photo.author}
          </p>
        </div>

        <button
          onClick={handleHeartClick}
          aria-label={isFavourited ? 'Remove from favourites' : 'Add to favourites'}
          className="flex-shrink-0 ml-3 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#e8d5b0]/30"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className={`w-5 h-5 transition-all duration-200 ${heartAnimating ? 'heart-pop' : ''} ${
              isFavourited ? 'fill-rose-500 stroke-rose-500' : 'fill-none stroke-[#555] hover:stroke-rose-400'
            }`}
            strokeWidth={1.8}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>
    </article>
  )
}

export default PhotoCard