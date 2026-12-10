import { tweenTo } from 'mugitu'
import { Slider } from '@andresclua/sliderkit'
import { arrows, hooks } from '@andresclua/sliderkit-plugins'

// Dim every card, then bring the centre one forward. Loop clones are copies of the
// same slide, so the centre slide and all its clones get the focus together.
function applyFocus(slider) {
  const { slideItems, index, cloneCount, slideCount } = slider.getInfo()
  const items  = [...slideItems]
  const center = (index + 1 - cloneCount + slideCount) % slideCount
  const isCenter = (_, j) => (j - cloneCount + slideCount * 2) % slideCount === center

  tweenTo(items.filter((s, j) => !isCenter(s, j)), { opacity: 0.5, scale: 0.92, duration: 0.35, easing: 'out3' })
  tweenTo(items.filter(isCenter), { opacity: 1, scale: 1, duration: 0.35, easing: 'out3' })
}

let sliderInst = null

new Slider('#demo-hooks-focus', {
  items: 3,
  gutter: 16,
  slideBy: 1,
  loop: true,
  speed: 350,
  plugins: [
    arrows(),
    hooks({
      onInit({ slider }) { sliderInst = slider; applyFocus(slider) },
      afterChange() { if (sliderInst) requestAnimationFrame(() => applyFocus(sliderInst)) },
    }),
  ],
})
