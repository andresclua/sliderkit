import { tweenFrom, tweenFromTo, set } from 'mugitu'
import { Slider } from '@andresclua/sliderkit'
import { arrows, hooks } from '@andresclua/sliderkit-plugins'

let sliderInst = null

new Slider('#demo-hooks-cards', {
  items: 3,
  gutter: 24,
  slideBy: 'page',
  loop: true,
  speed: 400,
  plugins: [
    arrows(),
    hooks({
      onInit({ slider, slides }) {
        sliderInst = slider
        const active = slides.filter(s =>
          s.classList.contains('sliderkit__item--active') &&
          !s.classList.contains('sliderkit__item--clone')
        )
        active.forEach((card, i) => {
          const d = i * 0.1
          tweenFrom(card, { x: 48, autoAlpha: 0, duration: 0.45, easing: 'out4', delay: d, clearProps: 'all' })
          tweenFrom(card.querySelectorAll('.hc-num, .hc-title, .hc-text, .hc-cta'), {
            y: 18, autoAlpha: 0, lag: 0.07, duration: 0.38, easing: 'out3', delay: d + 0.1, clearProps: 'all',
          })
        })
      },
      beforeChange() {
        if (!sliderInst) return
        sliderInst.slides.forEach(s => {
          if (s.classList.contains('sliderkit__item--active'))
            set(s, { opacity: 0 })
        })
      },
      afterChange({ slide, direction }) {
        if (!sliderInst) return
        const sign = direction === 'forward' ? 1 : -1
        const track = slide.parentElement

        sliderInst.slides.forEach(s => {
          if (!s.classList.contains('sliderkit__item--active'))
            s.style.removeProperty('opacity')
        })

        const animateCards = (cards) => {
          cards.forEach((card, i) => {
            const d = i * 0.1
            tweenFromTo(card, {
              opacity: [0, 1], x: [sign * 48, 0], duration: 0.45, easing: 'out4', delay: d, clearProps: 'all',
            })
            tweenFrom(card.querySelectorAll('.hc-num, .hc-title, .hc-text, .hc-cta'), {
              y: sign * 18, autoAlpha: 0, lag: 0.07, duration: 0.38,
              easing: 'out3', delay: d + 0.1, clearProps: 'all',
            })
          })
        }

        const active = [...track.querySelectorAll('.sliderkit__item--active:not(.sliderkit__item--clone)')]

        if (active.length > 0) {
          animateCards(active)
        } else {
          requestAnimationFrame(() => {
            animateCards([...track.querySelectorAll('.sliderkit__item--active:not(.sliderkit__item--clone)')])
          })
        }
      },
    }),
  ],
})
