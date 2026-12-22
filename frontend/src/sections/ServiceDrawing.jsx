// Miniatures use the same landscape, foil and paper across print, screens and signage.
function Scene({ x = 0, y = 0, w = 60, h = 32 }) {
  return (
    <g
      transform={
        'translate(' + x + ' ' + y + ') scale(' + w / 60 + ' ' + h / 32 + ')'
      }
      stroke="none"
    >
      <path className="wash" d="M0 0H60V32H0Z" />
      <circle className="foil" cx="42" cy="10" r="6" />
      <path className="sage" d="M0 24 Q16 3 34 20 Q48 28 60 17V32H0Z" />
      <path className="pine" d="M0 28 Q18 32 40 19 Q53 12 60 15V32H0Z" />
    </g>
  )
}
function Page({ x = 40, y = 12, w = 60, h = 76 }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <rect width={w} height={h} rx="2" className="sheet" />
      <path
        d={
          'M6 8h' +
          w * 0.48 +
          ' M6 ' +
          (h - 13) +
          'h' +
          (w - 12) +
          ' M6 ' +
          (h - 7) +
          'h' +
          w * 0.53
        }
      />
      <Scene x={6} y={14} w={w - 12} h={h - 33} />
    </g>
  )
}
function Window({ children }) {
  return (
    <>
      <rect className="sheet" x="18" y="16" width="104" height="68" rx="5" />
      <path d="M18 28H122M25 22H26M31 22H32M37 22H38" />
      {children}
    </>
  )
}
function Handset({ children }) {
  return (
    <>
      <rect className="sheet" x="47" y="6" width="46" height="88" rx="8" />
      <path d="M64 12h12M64 88h12" />
      {children}
    </>
  )
}
function Triangle() {
  return <path d="M64 37L83 50L64 63Z" className="foil" />
}
function Drawing({ type }) {
  switch (type) {
    case 'leaflet':
      return (
        <>
          <g transform="rotate(-14 70 50)">
            <Page x={34} y={14} />
          </g>
          <g transform="rotate(9 70 50)">
            <Page x={46} y={10} />
          </g>
        </>
      )
    case 'poster':
      return (
        <>
          <path d="M41 86L47 14H93L100 86M63 22V9H77V22M28 87H112" />
          <path className="sage" d="M87 17H95L111 86H98Z" />
          <Page x={38} y={17} w={60} h={64} />
        </>
      )
    case 'billboard':
      return (
        <>
          <path d="M23 88H117M50 86V51H56V86M84 86V51H90V86M35 19V12H45M90 19V12H100" />
          <rect
            x="12"
            y="19"
            width="116"
            height="47"
            rx="2"
            className="sheet"
          />
          <Scene x={62} y={24} w={61} h={37} />
          <path d="M21 33H53M21 39H48M21 51H42" />
          <path className="foil" d="M10 66H130V71H10Z" />
        </>
      )
    case 'banner':
      return (
        <Window>
          <Scene x={73} y={34} w={43} h={28} />
          <path d="M26 39H64M26 46H55M26 72H85" />
          <rect className="foil" x="26" y="52" width="20" height="7" rx="3" />
          <path
            className="sheet"
            d="M89 55L115 69L104 72L114 85L106 90L97 76L90 85Z"
          />
        </Window>
      )
    case 'mark':
      return (
        <>
          <circle cx="70" cy="50" r="40" className="sheet" />
          <circle cx="70" cy="50" r="34" strokeDasharray="2 4" />
          <path d="M47 69Q58 66 70 30L86 69H91M58 57H81M53 69H63" />
          <path className="foil" d="M70 51Q72 31 91 29Q89 48 70 51Z" />
        </>
      )
    case 'swatches':
      return (
        <>
          {[-38, -13, 13, 38].map((deg, i) => (
            <g key={deg} transform={'rotate(' + deg + ' 70 80)'}>
              <rect
                x="56"
                y="11"
                width="28"
                height="80"
                rx="3"
                className="sheet"
              />
              <rect
                x="60"
                y="15"
                width="20"
                height="42"
                className={['pine', 'sage', 'wash', 'foil'][i]}
              />
              <path d="M61 63H77M61 68H71" />
              <circle cx="70" cy="81" r="3" />
            </g>
          ))}
        </>
      )
    case 'envelope':
      return (
        <>
          <path className="wash" d="M20 42L70 8L120 42V87H20Z" />
          <Page x={37} y={20} w={66} h={60} />
          <path className="sheet" d="M20 42L69 72L120 42V87H20Z" />
          <path d="M20 87L59 66M120 87L81 66" />
          <circle cx="70" cy="68" r="9" className="foil" />
        </>
      )
    case 'book':
      return (
        <>
          <path
            className="sheet"
            d="M70 22Q47 10 16 16V80Q43 73 70 85Q97 73 124 80V16Q93 10 70 22Z"
          />
          <path d="M70 22V85M81 32H114M81 39H107M81 46H111M81 64H104" />
          <Scene x={24} y={26} w={36} h={38} />
        </>
      )
    case 'post':
      return (
        <>
          <rect x="34" y="10" width="72" height="80" rx="5" className="sheet" />
          <circle className="foil" cx="44" cy="19" r="4" />
          <path d="M53 19H80M55 79H84M43 75L48 80L53 75" />
          <Scene x={39} y={28} w={62} h={41} />
        </>
      )
    case 'carousel':
      return (
        <>
          <Page x={12} y={24} w={44} h={54} />
          <Page x={84} y={24} w={44} h={54} />
          <Page x={41} y={11} w={58} h={72} />
          <path d="M60 91h2M69 91h2M78 91h2" />
        </>
      )
    case 'phone':
      return (
        <Handset>
          <Scene x={52} y={18} w={36} h={54} />
          <path d="M54 78h22" />
        </Handset>
      )
    case 'grid':
      return (
        <Window>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Scene
              key={i}
              x={24 + (i % 3) * 32}
              y={34 + Math.floor(i / 3) * 23}
              w={28}
              h={19}
            />
          ))}
        </Window>
      )
    case 'calendar':
    case 'countdown':
      return (
        <>
          <rect x="24" y="19" width="92" height="67" rx="5" className="sheet" />
          <path d="M24 35H116M43 11V26M97 11V26" />
          {type === 'calendar' ? (
            Array.from({ length: 10 }, (_, i) => (
              <rect
                key={i}
                className={i === 3 || i === 6 ? 'foil' : 'wash'}
                x={33 + 15 * (i % 5)}
                y={44 + 17 * Math.floor(i / 5)}
                width="10"
                height="10"
                rx="2"
              />
            ))
          ) : (
            <>
              <circle className="wash" cx="70" cy="60" r="19" />
              <path strokeWidth="3" d="M77 49H64V58C84 51 82 79 62 69" />
            </>
          )}
        </>
      )
    case 'sign':
      return (
        <>
          <path d="M45 90H95M67 90V11H73V90" />
          <path className="sheet" d="M25 19H106L119 31L106 43H25Z" />
          <path className="foil" d="M111 52H31L18 64L31 76H111Z" />
          <path d="M43 31H88M44 64H90" />
        </>
      )
    case 'moon':
      return (
        <Handset>
          <rect x="52" y="18" width="36" height="64" rx="2" className="pine" />
          <path
            stroke="none"
            className="foil"
            d="M73 27A13 13 0 1 0 83 46A14 14 0 0 1 73 27M59 61H81V63H59ZM63 68H77V70H63Z"
          />
        </Handset>
      )
    case 'reel':
      return (
        <>
          <circle className="sheet" cx="66" cy="49" r="39" />
          {[0, 72, 144, 216, 288].map((d) => (
            <circle
              key={d}
              cx="66"
              cy="25"
              r="9"
              transform={'rotate(' + d + ' 66 49)'}
              className="sage"
            />
          ))}
          <circle className="foil" cx="66" cy="49" r="6" />
          <path d="M64 88H122" />
        </>
      )
    case 'play':
      return (
        <Handset>
          <circle cx="70" cy="50" r="18" className="wash" />
          <Triangle />
        </Handset>
      )
    case 'frames':
      return (
        <>
          <rect
            className="sheet"
            x="15"
            y="18"
            width="110"
            height="64"
            rx="3"
          />
          <Scene x={21} y={30} w={98} h={40} />
          <Triangle />
          <path strokeDasharray="5 6" d="M22 24H120M22 76H120" />
        </>
      )
    case 'timeline':
      return (
        <>
          <Window>
            <path d="M34 42H108M34 55H108M34 68H108" opacity=".4" />
            <path d="M34 42H62M59 55H86M86 68H108" strokeWidth="7" />
            <circle className="foil" cx="82" cy="55" r="5" />
          </Window>
        </>
      )
    case 'sitemap':
      return (
        <>
          <path d="M70 28V61M25 63V48H115V63" />
          <rect className="foil" x="49" y="12" width="42" height="21" rx="5" />
          {[9, 54, 99].map((x) => (
            <rect
              key={x}
              className="sheet"
              x={x}
              y="62"
              width="32"
              height="23"
              rx="4"
            />
          ))}
        </>
      )
    case 'devices':
      return (
        <>
          <Window>
            <Scene x={24} y={34} w={90} h={44} />
          </Window>
          <rect className="sheet" x="91" y="41" width="33" height="52" rx="4" />
          <Scene x={95} y={48} w={25} h={36} />
        </>
      )
    case 'chat':
      return (
        <>
          <path
            className="wash"
            d="M70 44H115Q126 44 126 55V74Q126 82 116 82V92L101 82H70Q61 82 61 73V53Q61 44 70 44Z"
          />
          <path
            className="sheet"
            d="M26 12H84Q96 12 96 25V50Q96 59 85 59H49L28 73V59Q15 59 15 48V24Q15 12 26 12Z"
          />
          <path d="M30 30H81M30 41H65M77 70H110" />
        </>
      )
    case 'form':
      return (
        <>
          <Page />
          <rect className="sheet" x="43" y="14" width="54" height="70" />
          <path d="M49 27H85M49 38H91M49 48H83M49 58H91" />
          <rect className="foil" x="49" y="68" width="23" height="8" rx="3" />
        </>
      )
    case 'clock':
      return (
        <>
          <circle cx="70" cy="50" r="38" className="sheet" />
          <path d="M70 22V51L89 62M37 50H43M97 50H103M70 78V83" />
          <circle cx="70" cy="50" r="4" className="foil" />
        </>
      )
  }
}
export default function ServiceDrawing({ type }) {
  return (
    <svg
      className="format-drawing"
      aria-hidden="true"
      viewBox="0 0 140 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="70"
        cy="92"
        rx="48"
        ry="3.2"
        fill="#92703e"
        stroke="none"
        opacity=".15"
      />
      <g className="format-object">
        <Drawing type={type} />
      </g>
    </svg>
  )
}
