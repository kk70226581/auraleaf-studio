import { reelSources } from '../projectLinks'
import { useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  ListVideo,
  X,
} from 'lucide-react'
import { useViewer } from '../hooks/useViewer'

export const films = {
  'jewellery-house-by-harshitah': [
    ['House Journal 001 — Tourmaline', 'jhbh-tourmaline'],
    ['Our Clients Became the Faces of JHBH', 'jhbh-client-shoot'],
    ['Royal Fables invitation', 'royal-fables-invitation'],
    ['Royal Fables postcard', 'royal-fables-postcard'],
  ],
  'harmony-exhibition-2026': [
    ['Harmony Exhibition', 'harmony-exhibition-film'],
    ['Harmony Exhibition · Campaign reel', 'harmony-campaign'],
  ],
  'animated-birthday-invitation': [
    ['Make a Wish · Invitation concept', 'make-a-wish'],
  ],
  'father-daughter-storytelling': [
    ['Illustrated story', 'father-daughter-storytelling'],
  ],
  '25th-anniversary-customised-t-shirt-design': [
    ['Anniversary keepsake', 'anniversary-tshirt-original'],
  ],
}

export default function FilmPlayer({ playlist, onClose, initialIndex = 0 }) {
  const [index, setIndex] = useState(initialIndex)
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
        {reelSources[file] && (
          <a
            className="circle reel-source"
            href={reelSources[file]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={'View ' + label + ' on Instagram'}
          >
            <Instagram size={18} />
          </a>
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
        aria-label={label}
        poster={'/media/' + file + '-still.webp'}
        src={'/media/' + file + '.mp4'}
      />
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
