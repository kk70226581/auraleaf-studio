export default function HarmonyArtwork({ alt = '', loading = 'eager' }) {
  return (
    <div className="harmony-artwork">
      <img
        src="/media/harmony-exhibition-film-still.webp"
        alt=""
        loading={loading}
        fetchPriority="low"
      />
      <img
        className="harmony-poster"
        src="/media/harmony-exhibition.webp"
        srcSet="/media/harmony-exhibition-mobile.webp 640w, /media/harmony-exhibition.webp 666w"
        sizes="(max-width:700px) 90vw, 52vw"
        width="666"
        height="1000"
        alt={alt}
        loading={loading}
        fetchPriority="low"
      />
      <img
        src="/media/harmony-exhibition-showcase.webp"
        alt=""
        loading={loading}
        fetchPriority="low"
      />
    </div>
  )
}
