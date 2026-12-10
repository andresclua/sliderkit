import { tweenTo, tweenFrom } from 'mugitu'
import { Slider } from '@andresclua/sliderkit'
import { arrows, pagination, hooks } from '@andresclua/sliderkit-plugins'
import { fadeEffect } from '@andresclua/sliderkit-effects'

let track, inner, overflow

function setHeight(h, animate) {
  const els = [track, inner, overflow]
  if (animate) tweenTo(els, { height: h, duration: 0.4, easing: 'inOut3' })
  else els.forEach(el => el && (el.style.height = h + 'px'))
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
        track    = slider.container
        inner    = slider.innerWrapper
        overflow = inner.parentElement
        setHeight(slides[0].offsetHeight, false)
        tweenFrom(slides[0].querySelectorAll('.fade-tag, .fade-title, .fade-sub'), {
          y: 28, autoAlpha: 0, lag: 0.1, duration: 0.55, easing: 'out4', clearProps: 'all',
        })
      },
      beforeChange({ incoming }) {
        setHeight(incoming.offsetHeight, true)
        tweenFrom(incoming.querySelectorAll('.fade-tag, .fade-title, .fade-sub'), {
          y: 28, autoAlpha: 0, lag: 0.1, duration: 0.55, easing: 'out4', delay: 0.25, clearProps: 'all',
        })
      },
    }),
  ],
})
