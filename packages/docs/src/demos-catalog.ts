export type DemoGroup = 'basics' | 'layout' | 'input' | 'navigation' | 'effects' | 'events'

export interface DemoEntry {
  slug:        string
  label:       string
  title:       string
  description: string
  tags:        string[]
  group:       DemoGroup
}

export const DEMOS: DemoEntry[] = [
  {
    slug: 'base',
    label: 'Base',
    title: 'Base slider',
    description: 'The simplest slider. Loop enabled, touch navigation out of the box.',
    tags: ['core', 'basic', 'loop', 'touch'],
    group: 'basics',
  },
  {
    slug: 'non-loop',
    label: 'Non-loop',
    title: 'Non-loop',
    description: 'Linear slider that stops at the first and last slide. Arrows auto-disable at boundaries.',
    tags: ['core', 'no-loop', 'linear', 'boundaries'],
    group: 'basics',
  },
  {
    slug: 'rewind',
    label: 'Rewind',
    title: 'Rewind',
    description: 'Like non-loop but reaching the last slide jumps back to the first in one animated step.',
    tags: ['core', 'rewind', 'no-loop'],
    group: 'basics',
  },
  {
    slug: 'infinite-loop',
    label: 'Infinite Loop',
    title: 'Infinite Loop',
    description: 'Seamless infinite navigation with loop: true. Boundary slides are cloned so every transition looks continuous.',
    tags: ['core', 'loop', 'infinite', 'clones'],
    group: 'basics',
  },
  {
    slug: 'start-index',
    label: 'Start Index',
    title: 'Start Index',
    description: 'Open the slider at any slide index with startIndex (0-based).',
    tags: ['core', 'start-index', 'api'],
    group: 'basics',
  },
  {
    slug: 'responsive',
    label: 'Responsive',
    title: 'Responsive / Breakpoints',
    description: 'Pass a responsive map to change any option at specific window widths.',
    tags: ['core', 'responsive', 'breakpoints', 'multi-slide'],
    group: 'layout',
  },
  {
    slug: 'gutter-edgepadding',
    label: 'Gutter & Edge Padding',
    title: 'Gutter & Edge Padding',
    description: 'gutter adds pixel gap between slides. edgePadding makes adjacent slides peek in from the sides.',
    tags: ['core', 'gutter', 'edge-padding', 'multi-slide'],
    group: 'layout',
  },
  {
    slug: 'scaled-peek',
    label: 'Scaled Peek',
    title: 'Scaled Peek',
    description: 'Active card at full size, the next one peeking in smaller. Pure CSS on the active class.',
    tags: ['core', 'dots', 'scale', 'peek'],
    group: 'layout',
  },
  {
    slug: 'fade-rise-arrows',
    label: 'Fade & Rise + Arrows',
    title: 'Fade & Rise + Arrows',
    description: 'One card at a time; active rises in, others fade. Pill arrows aligned right below.',
    tags: ['core', 'arrows', 'fade', 'translate'],
    group: 'layout',
  },
  {
    slug: 'center',
    label: 'Center Mode',
    title: 'Center Mode',
    description: 'center:true keeps the active slide centred in the viewport. Adjacent slides peek in from both sides.',
    tags: ['core', 'center', 'edge-padding'],
    group: 'layout',
  },
  {
    slug: 'slide-by-page',
    label: 'Slide By Page',
    title: 'Slide By Page',
    description: 'slideBy:"page" advances the whole visible page at once instead of one slide at a time.',
    tags: ['core', 'slide-by', 'multi-slide'],
    group: 'layout',
  },
  {
    slug: 'auto-height',
    label: 'Auto Height',
    title: 'Auto Height',
    description: 'The container animates its height to match each slide\'s natural height on every slide change.',
    tags: ['core', 'height', 'animation', 'auto-height'],
    group: 'layout',
  },
  {
    slug: 'vertical',
    label: 'Vertical',
    title: 'Vertical slider',
    description: 'Top-to-bottom track. Set axis: "vertical" and give the container a fixed height.',
    tags: ['core', 'vertical', 'axis'],
    group: 'layout',
  },
  {
    slug: 'freeze-disable',
    label: 'Freeze / Disable',
    title: 'Freeze & Disable',
    description: 'The slider auto-disables when all slides fit on one page. You can also call disable() and enable() manually.',
    tags: ['core', 'freeze', 'disable', 'api'],
    group: 'layout',
  },
  {
    slug: 'mouse-drag',
    label: 'Mouse Drag',
    title: 'Mouse Drag',
    description: 'Enable mouseDrag: true to let desktop users click and drag the slider.',
    tags: ['core', 'drag', 'mouse', 'desktop'],
    group: 'input',
  },
  {
    slug: 'smooth',
    label: 'Smooth Drag',
    title: 'Smooth drag',
    description: 'Lerped drag with inertia, horizontal trackpad scroll and a velocity-driven skew. Boilerplate for the home page slider, without WebGL.',
    tags: ['plugin', 'smooth', 'drag', 'inertia', 'lerp', 'skew', 'velocity', 'trackpad'],
    group: 'input',
  },
  {
    slug: 'marquee',
    label: 'Marquee',
    title: 'Marquee',
    description: 'A strip that never stops moving, like the old <marquee> tag, at a speed in pixels per second. Pauses on hover, focus and when off screen.',
    tags: ['plugin', 'marquee', 'ticker', 'infinite', 'continuous', 'speed'],
    group: 'input',
  },
  {
    slug: 'mouse-wheel',
    label: 'Mouse Wheel',
    title: 'Mouse Wheel',
    description: 'Navigate with the mouse wheel or trackpad. A cooldown prevents skipping slides mid-transition.',
    tags: ['plugin', 'mouse-wheel', 'scroll'],
    group: 'input',
  },
  {
    slug: 'keyboard',
    label: 'Keyboard',
    title: 'Keyboard navigation',
    description: 'Click the slider to focus it, then press ← → (or ↑ ↓ for vertical) to navigate.',
    tags: ['plugin', 'keyboard', 'a11y', 'accessibility'],
    group: 'input',
  },
  {
    slug: 'autoplay',
    label: 'Autoplay',
    title: 'Autoplay',
    description: 'Auto-advances on a fixed interval. Pauses on hover, focus, touch, and drag.',
    tags: ['plugin', 'autoplay', 'auto'],
    group: 'input',
  },
  {
    slug: 'thumbs',
    label: 'Thumbs',
    title: 'Thumbnail navigation',
    description: 'Click any thumbnail to jump to that slide. Active thumbnail updates automatically.',
    tags: ['plugin', 'thumbs', 'navigation'],
    group: 'navigation',
  },
  {
    slug: 'progress',
    label: 'Progress',
    title: 'Progress bar',
    description: 'A bar that fills from left to right as you advance through the slides.',
    tags: ['plugin', 'progress'],
    group: 'navigation',
  },
  {
    slug: 'fade',
    label: 'Fade',
    title: 'Fade effect',
    description: 'Slides cross-fade instead of sliding. From @andresclua/sliderkit-effects.',
    tags: ['effect', 'fade', 'transition'],
    group: 'effects',
  },
  {
    slug: 'flip',
    label: 'Flip',
    title: 'Flip effect',
    description: 'Slides flip on the Y axis like turning a card. Direction-aware.',
    tags: ['effect', 'flip', '3d', 'transition'],
    group: 'effects',
  },
  {
    slug: 'clip-path',
    label: 'Clip Path',
    title: 'Clip-path effect',
    description: 'Slides reveal with clip-path animations — wipe, circle, and diamond shapes.',
    tags: ['effect', 'clip-path', 'transition', 'reveal'],
    group: 'effects',
  },
  {
    slug: 'webgl',
    label: 'WebGL',
    title: 'WebGL Effects',
    description: 'GPU-powered transitions using raw WebGL: displacement map warp, chromatic RGB-shift aberration, and a radial-reveal custom shader.',
    tags: ['webgl', 'glsl', 'shader', 'displacement', 'rgb-shift', 'transition', 'canvas'],
    group: 'effects',
  },
  {
    slug: 'events',
    label: 'Events',
    title: 'Events live log',
    description: 'Navigate the slider and watch every lifecycle event fire in real time.',
    tags: ['core', 'events', 'lifecycle'],
    group: 'events',
  },
  {
    slug: 'hooks',
    label: 'Hooks',
    title: 'Hooks — lifecycle callbacks',
    description: 'Drive your own animations (Web Animations API, CSS) from slider lifecycle events: onInit, beforeChange, afterChange, onDragStart, onDragEnd, onResize, beforeDestroy.',
    tags: ['plugin', 'hooks', 'web-animations', 'animation', 'lifecycle'],
    group: 'events',
  },
  {
    slug: 'a11y',
    label: 'Accessibility',
    title: 'Accessibility',
    description: 'WAI-ARIA carousel pattern — roles, roledescriptions, and live slide labels.',
    tags: ['plugin', 'a11y', 'accessibility', 'aria'],
    group: 'events',
  },
]

// Sidebar and index order. Entries in DEMOS are listed in the order they appear within their group.
export const GROUP_ORDER: DemoGroup[] = ['basics', 'layout', 'input', 'navigation', 'effects', 'events']

export const GROUP_LABELS: Record<DemoGroup, string> = {
  basics:     'Basics',
  layout:     'Layout & sizing',
  input:      'Input & motion',
  navigation: 'Navigation UI',
  effects:    'Effects & WebGL',
  events:     'Events & accessibility',
}

export const GROUP_HINTS: Record<DemoGroup, string> = {
  basics:     'Start here: the core slider, looping and starting position.',
  layout:     'How many slides show, how they are spaced, sized and aligned.',
  input:      'Drag, wheel, keyboard, autoplay and smooth inertia.',
  navigation: 'Thumbnails and progress indicators that follow the slider.',
  effects:    'CSS transitions and GPU shaders instead of a plain slide.',
  events:     'Events, lifecycle hooks and the WAI-ARIA carousel pattern.',
}

export function getDemosByGroup(group: DemoGroup): DemoEntry[] {
  return DEMOS.filter(d => d.group === group)
}

export function searchDemos(query: string): DemoEntry[] {
  const q = query.toLowerCase().trim()
  if (!q) return DEMOS
  return DEMOS.filter(d =>
    d.title.toLowerCase().includes(q) ||
    d.label.toLowerCase().includes(q) ||
    d.description.toLowerCase().includes(q) ||
    d.tags.some(t => t.includes(q))
  )
}
