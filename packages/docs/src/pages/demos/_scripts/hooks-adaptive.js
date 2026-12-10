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
let wrappers = []

// Animate from the current height (even mid-animation) to the new one.
// The core owns these elements' CSS transition, so we use el.animate instead.
function setHeight(h, animate = true) {
  wrappers.forEach(el => {
    const from = getComputedStyle(el).height
    el.getAnimations().forEach(a => a.cancel())
    el.style.height = h + 'px'
    if (animate) el.animate({ height: [from, h + 'px'] }, { duration: 400, easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)' })
  })
}

new Slider('#demo-hooks-stagger-long', {
  items: 1,
  loop: true,
  speed: 600,
  plugins: [
    arrows(),
    pagination({ type: 'dots', clickable: true }),
    fadeEffect({ duration: 600, easing: 'ease-in-out', adaptiveHeight: true }),
    hooks({
      onInit({ slider, slides }) {
        const inner = slider.innerWrapper
        wrappers = [slider.container, inner, inner.parentElement]
        setHeight(slides[0].offsetHeight, false)
        enter(slides[0].querySelectorAll(PARTS), { y: 28 })
      },
      beforeChange({ incoming }) {
        setHeight(incoming.offsetHeight)
        enter(incoming.querySelectorAll(PARTS), { y: 28, delay: 250 })
      },
    }),
  ],
})
