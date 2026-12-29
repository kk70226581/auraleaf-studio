// Keep related pieces together when a tall print is shown in a wide space.
const pairs = {
  'jhbh-portrait': 'jhbh-tourmaline-still',
  'jhbh-tourmaline-still-thumb': 'jhbh-portrait',
  'iim-01-preview': 'iim-02-preview',
  'jhbh-handloom': 'jhbh-independence',
  'jhbh-client-shoot-still': 'jhbh-portrait',
  'jhbh-royal-fables-billboard': 'royal-fables-invitation-still',
  'royal-fables-postcard-still': 'royal-fables-invitation-still',
  'harmony-exhibition': 'harmony-exhibition-film-still',
  'harmony-campaign-still': 'harmony-exhibition-showcase',
  'harmony-exhibition-film-still': 'harmony-exhibition-showcase',
  'amyra-still': 'amyra-reminder',
  'anniversary-tshirt-original-still': 'silver-anniversary-still',
  'father-daughter-storytelling-still': 'father-daughter-storytelling-poster',
}

const ratios = {
  'jhbh-royal-fables-billboard': 1,
  'amyra-reminder': 1,
  'harmony-exhibition': 0.666,
  'harmony-exhibition-showcase': 0.578,
  'harmony-exhibition-film-still': 0.578,
  'father-daughter-storytelling-poster': 406 / 522,
}

export const fileName = (src) =>
  src
    .split('/')
    .pop()
    .replace(/\.(webp|jpg)$/, '')

export function paper(src) {
  const file = fileName(src)
  if (/^plant-/.test(file)) return 'sage'
  if (/^harmony-/.test(file)) return 'pine'
  if (/^amyra-/.test(file)) return 'peach'
  if (/^(concept-paper|make-a-wish)/.test(file)) return 'rose'
  if (/^(bhajan-jamming|sawan-mela)/.test(file)) return 'slate'
  if (/^jhbh-(portrait|tourmaline)/.test(file)) return 'velvet'
  if (/^father-daughter/.test(file)) return 'stone'
  if (/^concept-perfume/.test(file)) return 'clay'
  return 'linen'
}

export function artworkFiles(src) {
  if (src === 'iim') return [1, 2, 3].map((n) => '/media/iim-0' + n + '.jpg')
  const pair = pairs[fileName(src)]
  return pair ? [src, '/media/' + pair + '.webp'] : [src]
}

export default function Artwork({
  src,
  describe,
  onOpen,
  active = true,
  priority = 'auto',
  lazy = false,
  className,
}) {
  // Use two pages in the spread. The viewer retains every page in the set.
  const files = artworkFiles(src).slice(0, 2)
  const portrait =
    files.length === 1 &&
    /^(sawan-mela|make-a-wish-still|bhajan-jamming-poster|father-daughter-storytelling-poster|anniversary-tshirt-original-poster|silver-anniversary-still)$/.test(
      fileName(src),
    )
  const columns =
    files.length === 1
      ? '1fr'
      : files.map((file) => (ratios[fileName(file)] || 0.5625) + 'fr').join(' ')
  return (
    <div
      className="art-spread"
      data-paper={paper(src)}
      data-count={files.length}
      style={{
        gridTemplateColumns: columns,
        '--ambient-art': portrait ? 'url("' + src + '")' : undefined,
      }}
      data-portrait={portrait || undefined}
    >
      {files.map((file, i) => {
        const alt = describe(file)
        const image = (
          <img
            key={file}
            src={file}
            alt={alt}
            className={i === 0 ? className : undefined}
            loading={lazy ? 'lazy' : undefined}
            fetchPriority={i === 0 ? priority : 'auto'}
          />
        )
        if (!onOpen) return image
        return (
          <button
            key={file}
            type="button"
            aria-label={'Enlarge ' + alt}
            aria-haspopup="dialog"
            tabIndex={active ? 0 : -1}
            onClick={() => onOpen(file)}
          >
            {image}
          </button>
        )
      })}
    </div>
  )
}
