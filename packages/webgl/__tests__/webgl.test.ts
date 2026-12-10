import { engine } from 'mugitu'
import { webgl } from '../src/webgl'

// ponytail: fake GL that records u_progress; enough to drive the plugin without a GPU
const progress: number[] = []
const gl = new Proxy({} as any, {
  get: (_, k) =>
    k === 'getUniformLocation' ? (_p: unknown, n: string) => n
    : k === 'uniform1f' ? (n: string, v: number) => { if (n === 'u_progress') progress.push(v) }
    : k === 'getExtension' ? () => null
    : () => 1,
})
HTMLCanvasElement.prototype.getContext = (() => gl) as any
globalThis.ResizeObserver = class { observe() {} disconnect() {} } as any

test('a new transition overwrites the running one instead of finishing it', () => {
  engine.manual = true
  let onIndex: (i: { displayIndex: number }) => void = () => {}
  const slider = { outerWrapper: document.createElement('div'), on: (_: string, fn: any) => { onIndex = fn }, off() {} }
  const img = {} as HTMLImageElement
  const plugin = webgl({ effect: 'radial', assets: { images: [img, img, img] }, duration: 1000, easing: t => t })
  plugin.install(slider as any)

  onIndex({ displayIndex: 2 })
  engine.tick(0.5)
  const mid = progress.at(-1)!
  expect(mid).toBeGreaterThan(0.3)
  expect(mid).toBeLessThan(0.7)

  onIndex({ displayIndex: 3 }) // interrupt halfway
  const from = progress.length
  for (let i = 0; i < 12; i++) engine.tick(0.1)
  const after = progress.slice(from)

  expect(after[0]).toBeLessThan(mid)                 // restarted from 0, not continuing
  expect(after).toEqual([...after].sort((a, b) => a - b)) // only one tween writes: no old values mixed in
  expect(after.length).toBeLessThanOrEqual(12)        // one draw per frame, the old tween is gone
  expect(after.at(-1)).toBe(1)
  plugin.destroy()
})
