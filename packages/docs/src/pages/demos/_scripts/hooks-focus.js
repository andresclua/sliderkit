import { Slider } from '@andresclua/sliderkit'
import { arrows, hooks } from '@andresclua/sliderkit-plugins'

// Dim every card, then bring the centre one forward. Loop clones are copies of the
// same slide, so the centre slide and all its clones get the focus together.
// A CSS transition does the animating: we only set the target values.
function applyFocus(slider) {
  const { slideItems, index, cloneCount, slideCount } = slider.getInfo()
  const center = (index + 1 - cloneCount + slideCount) % slideCount

  ;[...slideItems].forEach((s, j) => {
    const on = (j - cloneCount + slideCount * 2) % slideCount === center
    s.style.transition = 'opacity 0.35s, transform 0.35s'
    s.style.transitionTimingFunction = 'cubic-bezier(0.215, 0.61, 0.355, 1)'
    s.style.opacity   = on ? '1' : '0.5'
    s.style.transform = on ? 'none' : 'scale(0.92)'
  })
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
