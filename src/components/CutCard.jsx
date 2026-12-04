/**
 * CutCard — chamfered card (top-left + bottom-right) with a border
 * that follows the cut, and equal-height-friendly layout.
 *
 * Props:
 *  - as: element type for the inner surface (default 'div')
 *  - size: 'md' (18px chamfer) | 'sm' (12px chamfer)
 *  - borderColor: CSS color for the border layer
 *  - borderWidth: border thickness in px (default 1)
 *  - reveal: adds `.reveal` to the wrapper for GSAP
 *  - revealDelay: stagger delay in seconds
 *  - className: extra classes for the inner surface
 *  - wrapperClassName: extra classes for the outer wrapper
 *  - children
 */
export default function CutCard({
  as: Tag = 'div',
  size = 'md',
  borderColor = 'rgba(32,43,77,0.10)',
  borderWidth = 1,
  reveal = false,
  revealDelay = 0,
  className = '',
  wrapperClassName = '',
  children,
  ...rest
}) {
  const cut = size === 'sm' ? 12 : 18

  // Outer polygon — the border layer
  const outerClip = `polygon(
    ${cut}px 0,
    100% 0,
    100% calc(100% - ${cut}px),
    calc(100% - ${cut}px) 100%,
    0 100%,
    0 ${cut}px
  )`

  // Inner polygon — inset by borderWidth on every straight edge.
  // For a 45° chamfer, the cut shrinks by borderWidth / √2 ≈ 0.707 * borderWidth.
  const innerCut = cut - 0.707 * borderWidth
  const innerClip = `polygon(
    ${innerCut}px ${borderWidth}px,
    calc(100% - ${borderWidth}px) ${borderWidth}px,
    calc(100% - ${borderWidth}px) calc(100% - ${innerCut}px),
    calc(100% - ${innerCut}px) calc(100% - ${borderWidth}px),
    ${borderWidth}px calc(100% - ${borderWidth}px),
    ${borderWidth}px ${innerCut}px
  )`

  return (
    <div
      className={[
        'relative flex flex-col h-full',
        reveal ? 'reveal' : '',
        wrapperClassName,
      ].filter(Boolean).join(' ')}
      style={revealDelay ? { '--reveal-delay': `${revealDelay}s` } : undefined}
    >
      {/* Border layer */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: borderColor, clipPath: outerClip }}
        aria-hidden="true"
      />
      {/* Inner surface */}
      <Tag
        {...rest}
        className={[
          'relative flex-1 flex flex-col',
          className,
        ].filter(Boolean).join(' ')}
        style={{ clipPath: innerClip }}
      >
        {children}
      </Tag>
    </div>
  )
}