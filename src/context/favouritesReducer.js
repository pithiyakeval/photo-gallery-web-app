export const ACTIONS = {
    TOGGLE_FAVOURITE: 'TOGGLE_FAVOURITE',
    HYDRATE: 'HYDRATE',
  }
  
  export function favouritesReducer(state, action) {
    switch (action.type) {
      case ACTIONS.TOGGLE_FAVOURITE: {
        const alreadyFavourited = state.includes(action.payload)
        if (alreadyFavourited) {
          return state.filter((id) => id !== action.payload)
        } else {
          return [...state, action.payload]
        }
      }
      case ACTIONS.HYDRATE: {
        return action.payload
      }
      default:
        return state
    }
  }
  
  const STORAGE_KEY = 'photo_gallery_favourites'
  
  export function loadFavourites() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }
  
  export function saveFavourites(favourites) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites))
    } catch {
      // silently fail
    }
  }