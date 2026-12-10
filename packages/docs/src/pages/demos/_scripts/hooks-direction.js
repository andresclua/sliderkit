import { Slider } from '@andresclua/sliderkit'
import { arrows, pagination, hooks } from '@andresclua/sliderkit-plugins'
import { fadeEffect } from '@andresclua/sliderkit-effects'

// Fade elements in from an offset, one after another (Web Animations API, no library)
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
function enter(els, { x = 0, y = 0, lag = 100, delay = 0, duration = 550 } = {}) {
  ;[...els].forEach((el, i) => {
    el.getAnimations().forEach(a => a.cancel())
    el.animate(
      [{ opacity: 0, transform: reduce ? 'none' : `translate(${x}px, ${y}px)` }, { opacity: 1, transform: 'none' }],
      { duration, delay: delay + i * lag, easing: 'cubic-bezier(0.165, 0.84, 0.44, 1)', fill: 'backwards' },
    )
  })
}

const PARTS = '.fade-tag, .fade-title, .fade-sub'

new Slider('#demo-hooks-direction', {
  items: 1,
  loop: true,
  speed: 600,
  plugins: [
    arrows(),
    pagination({ type: 'dots', clickable: true }),
    fadeEffect({ duration: 600, easing: 'ease-in-out' }),
    hooks({
      onInit({ slides }) {
        enter(slides[0].querySelectorAll(PARTS), { x: 40, lag: 90, duration: 500 })
      },
      beforeChange({ incoming, direction }) {
        const sign = direction === 'forward' ? 1 : -1
        enter(incoming.querySelectorAll(PARTS), { x: sign * 50, lag: 90, delay: 200, duration: 500 })
      },
    }),
  ],
})
