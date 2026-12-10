import { tweenFrom } from 'mugitu'
import { Slider } from '@andresclua/sliderkit'
import { arrows, pagination, hooks } from '@andresclua/sliderkit-plugins'
import { fadeEffect } from '@andresclua/sliderkit-effects'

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
        tweenFrom(slides[0].querySelectorAll('.fade-tag, .fade-title, .fade-sub'), {
          x: 40, autoAlpha: 0, lag: 0.09, duration: 0.5, easing: 'out4', clearProps: 'all',
        })
      },
      beforeChange({ incoming, direction }) {
        const sign = direction === 'forward' ? 1 : -1
        tweenFrom(incoming.querySelectorAll('.fade-tag, .fade-title, .fade-sub'), {
          x: sign * 50, autoAlpha: 0, lag: 0.09, duration: 0.5, easing: 'out4', delay: 0.2, clearProps: 'all',
        })
      },
    }),
  ],
})
