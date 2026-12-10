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

new Slider('#demo-hooks-stagger', {
  items: 1,
  loop: true,
  speed: 600,
  plugins: [
    arrows(),
    pagination({ type: 'dots', clickable: true }),
    fadeEffect({ duration: 600, easing: 'ease-in-out' }),
    hooks({
      onInit({ slides })        { enter(slides[0].querySelectorAll(PARTS), { y: 28 }) },
      beforeChange({ incoming }) { enter(incoming.querySelectorAll(PARTS), { y: 28, delay: 250 }) },
    }),
  ],
})
