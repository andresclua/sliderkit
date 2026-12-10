import { tweenFrom } from 'mugitu'
import { Slider } from '@andresclua/sliderkit'
import { arrows, pagination, hooks } from '@andresclua/sliderkit-plugins'
import { fadeEffect } from '@andresclua/sliderkit-effects'

new Slider('#demo-hooks-stagger', {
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
          y: 28, autoAlpha: 0, lag: 0.1, duration: 0.55, easing: 'out4', clearProps: 'all',
        })
      },
      beforeChange({ incoming }) {
        tweenFrom(incoming.querySelectorAll('.fade-tag, .fade-title, .fade-sub'), {
          y: 28, autoAlpha: 0, lag: 0.1, duration: 0.55, easing: 'out4', delay: 0.25, clearProps: 'all',
        })
      },
    }),
  ],
})
