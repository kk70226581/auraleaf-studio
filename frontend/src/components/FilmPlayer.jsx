import { useState } from 'react'
import { ChevronLeft, ChevronRight, ListVideo, X } from 'lucide-react'
import { useViewer } from '../hooks/useViewer'

export const films = {
  'amyra-turns-one': [['Amyra Turns One · Birthday film', 'amyra']],
  'jewellery-house-by-harshitah': [
    ['House Journal 001 — Tourmaline', 'jhbh-tourmaline'],
    ['Our Clients Became the Faces of JHBH', 'jhbh-client-shoot'],
    ['Royal Fables invitation', 'royal-fables-invitation'],
    ['Royal Fables postcard', 'royal-fables-postcard'],
  ],
  'harmony-exhibition-2026': [
    ['Harmony Exhibition', 'harmony-exhibition-film'],
    ['Harmony Exhibition · Campaign film', 'harmony-campaign'],
  ],
  'animated-birthday-invitation': [
    ['Make a Wish · Invitation concept', 'make-a-wish'],
  ],
  'father-daughter-storytelling': [
    ['Illustrated story', 'father-daughter-storytelling'],
  ],
  '25th-anniversary-customised-t-shirt-design': [
    ['Anniversary keepsake', 'anniversary-tshirt-original'],
    ['A Journey in Print · White and black editions', 'silver-anniversary'],
  ],
}

export default function FilmPlayer({
  playlist,
  onClose,
  initialIndex = 0,
  continuous = false,
}) {
  const [index, setIndex] = useState(initialIndex)
  const [autoNext, setAutoNext] = useState(continuous)
  const [label, file] = playlist[index]
  const move = (step) =>
    setIndex((i) => (i + step + playlist.length) % playlist.length)
  const viewer = useViewer(move, onClose)
  return (
    <dialog className="cinema" aria-label="Studio films" {...viewer}>
      <div className="cinema-header">
        {playlist.length > 1 ? (
          <label className="choose-film">
            <ListVideo size={20} />
            <select
              value={index}
              aria-label="Choose film"
              onChange={(e) => setIndex(Number(e.target.value))}
            >
              {playlist.map(([title, id], i) => (
                <option key={id} value={i}>
                  {title}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <span aria-live="polite">{label}</span>
        )}
        <button className="circle" aria-label="Close films" onClick={onClose}>
          <X />
        </button>
      </div>
      <video
        key={file}
        controls
        playsInline
        autoPlay
        onEnded={() => {
          if (autoNext && index + 1 < playlist.length) move(1)
        }}
        aria-label={label}
        poster={'/media/' + file + '-still.webp'}
        src={'/media/' + file + '.mp4'}
      />
      {continuous && playlist.length > 1 && (
        <label className="cinema-next">
          <input
            type="checkbox"
            checked={autoNext}
            onChange={(e) => setAutoNext(e.target.checked)}
          />{' '}
          Play next automatically
        </label>
      )}
      {playlist.length > 1 && (
        <div className="pager">
          <button
            className="circle"
            aria-label="Previous film"
            onClick={() => move(-1)}
          >
            <ChevronLeft />
          </button>
          <span>
            {index + 1} / {playlist.length}
          </span>
          <button
            className="circle"
            aria-label="Next film"
            onClick={() => move(1)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </dialog>
  )
}
