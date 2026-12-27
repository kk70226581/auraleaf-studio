import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useViewer } from '../hooks/useViewer'

export const scenes = [
  [
    'studio-wall',
    'The inspiration wall',
    'A sunlit design table beneath botanical illustrations, jewellery imagery and tea garden prints',
  ],
  [
    'studio-jasmine',
    'Botanical studies',
    'A hand sketching jasmine from a fresh sprig, with green and terracotta paper samples',
  ],
  [
    'services-atelier',
    'Paper and foil',
    'A gold botanical motif on ivory paper beside a green envelope and colour samples',
  ],
  [
    'studio-founder-desk',
    'Colour and texture',
    'Green and natural linen, handmade paper and drafting tools on a worktable',
  ],
]
export function StudioGallery({ close, initialIndex = 0, onChange }) {
  const [active, setActive] = useState(initialIndex)
  const move = (n) => {
    const next = (active + n + scenes.length) % scenes.length
    setActive(next)
    onChange?.(next)
  }
  const viewer = useViewer(move, close)
  const [file, title, alt] = scenes[active]
  return (
    <dialog
      {...viewer}
      className="studio-gallery"
      aria-label="Studio moodboard"
    >
      <div>
        <div className="gallery-head">
          <p className="eyebrow">Studio moodboard</p>
          <button
            aria-label="Close moodboard"
            className="circle"
            onClick={close}
          >
            <X />
          </button>
        </div>
        <img key={file} src={'/media/' + file + '.webp'} alt={alt} />
        <div className="gallery-head">
          <p aria-live="polite">{title}</p>
          <div className="pager">
            <button
              aria-label="Previous study"
              className="circle"
              onClick={() => move(-1)}
            >
              <ChevronLeft />
            </button>
            <span>
              {active + 1} / {scenes.length}
            </span>
            <button
              aria-label="Next study"
              className="circle"
              onClick={() => move(1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}
