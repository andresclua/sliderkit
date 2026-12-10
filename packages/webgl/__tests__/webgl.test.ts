import { webgl } from '../src/webgl'

// ponytail: fake GL that records u_progress, and a hand-driven rAF clock; enough to run the plugin without a GPU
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

let now = 0
let queue = new Map<number, FrameRequestCallback>()
let nextId = 1
globalThis.requestAnimationFrame = cb => { queue.set(nextId, cb); return nextId++ }
globalThis.cancelAnimationFrame = id => { queue.delete(id) }
performance.now = () => now
const frame = (ms: number) => { now += ms; const q = queue; queue = new Map(); q.forEach(cb => cb(now)) }

test('a new transition interrupts the running one instead of finishing it', () => {
  let onIndex: (i: { displayIndex: number }) => void = () => {}
  const slider = { outerWrapper: document.createElement('div'), on: (_: string, fn: any) => { onIndex = fn }, off() {} }
  const img = {} as HTMLImageElement
  const plugin = webgl({ effect: 'radial', assets: { images: [img, img, img] }, duration: 1000, easing: t => t })
  plugin.install(slider as any)
  frame(16) // initial draw

  onIndex({ displayIndex: 2 })
  frame(0)
  for (let i = 0; i < 5; i++) frame(100)
  const mid = progress.at(-1)!
  expect(mid).toBeCloseTo(0.5)

  onIndex({ displayIndex: 3 }) // interrupt halfway
  const from = progress.length
  frame(0)
  for (let i = 0; i < 12; i++) { expect(queue.size).toBeLessThanOrEqual(1); frame(100) } // one loop, one draw per frame
  const after = progress.slice(from)

  expect(after[0]).toBe(0)                                // restarted, not continuing from 0.5
  expect(after).toEqual([...after].sort((a, b) => a - b)) // one loop only: no old values mixed in
  expect(after.at(-1)).toBe(1)
  expect(queue.size).toBe(0)                              // loop stopped at the end
  plugin.destroy()
})
