// A Client the desktop band carries, drawing nothing: it watches the
// surface's frame clock and says when it starts again after a gap. While the
// app's window isn't painted (minimized, behind other windows, the screen
// locked) the frames stop, and so do the band's images: an image drawn then
// starts its animations only once it shows, so the cache's countdown would
// pick up where it was drawn rather than where the clock is.
import type { ClientModule } from 'claude-code'

// How often the clock ticks, and how long a pause counts as the frames
// having stopped.
const TICK_MS = 1000
const GAP_MS = 5000

type Watch = { since: number }

const Awake: ClientModule<null, Watch> = (_props, surface) => {
  if (surface.state === undefined) {
    let last = Date.now()
    surface.every(TICK_MS, () => {
      const now = Date.now()
      if (now - last > GAP_MS) {
        surface.post({ kind: 'resumed', afterMs: now - last })
      }
      last = now
    })
    surface.post({ kind: 'started' })
    surface.setState({ since: last })
  }
  return surface.elements.Box({})
}

export default Awake
