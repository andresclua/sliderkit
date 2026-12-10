import { Slider } from '@andresclua/sliderkit'
import { arrows, hooks } from '@andresclua/sliderkit-plugins'

// Web Animations API, no library. fill: 'backwards' holds the first frame during the delay.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const OUT3 = 'cubic-bezier(0.215, 0.61, 0.355, 1)'
const OUT4 = 'cubic-bezier(0.165, 0.84, 0.44, 1)'
const from = (x, y) => (reduce ? 'none' : `translate(${x}px, ${y}px)`)

function enterCard(card, i, sign) {
  const d = i * 100
  card.style.removeProperty('opacity')
  card.animate(
    [{ opacity: 0, transform: from(sign * 48, 0) }, { opacity: 1, transform: 'none' }],
    { duration: 450, delay: d, easing: OUT4, fill: 'backwards' },
  )
  card.querySelectorAll('.hc-num, .hc-title, .hc-text, .hc-cta').forEach((el, j) => el.animate(
    [{ opacity: 0, transform: from(0, sign * 18) }, { opacity: 1, transform: 'none' }],
    { duration: 380, delay: d + 100 + j * 70, easing: OUT3, fill: 'backwards' },
  ))
}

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
        slides
          .filter(s => s.classList.contains('sliderkit__item--active') && !s.classList.contains('sliderkit__item--clone'))
          .forEach((card, i) => enterCard(card, i, 1))
      },
      beforeChange() {
        if (!sliderInst) return
        sliderInst.slides.forEach(s => {
          if (s.classList.contains('sliderkit__item--active')) s.style.opacity = '0'
        })
      },
      afterChange({ slide, direction }) {
        if (!sliderInst) return
        const sign  = direction === 'forward' ? 1 : -1
        const track = slide.parentElement

        sliderInst.slides.forEach(s => {
          if (!s.classList.contains('sliderkit__item--active')) s.style.removeProperty('opacity')
        })

        const animateCards = cards => cards.forEach((card, i) => enterCard(card, i, sign))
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
