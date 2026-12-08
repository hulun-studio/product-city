export type Point = [number, number, number]

export interface BuildingSite {
  position: Point
  footprint: [number, number]
  height: number
  anchor: Point
  focus: Point
  width: number
  rotation?: number
  model?: string
}

export const buildingSites: Record<string, BuildingSite> = {
  carpet: { position: [3,0,36], footprint:[49,29], height:12, anchor:[0,17,35], focus:[3,4,36], width:99, rotation:-.1 },
  renderpilot: { position:[-39,0,-27], footprint:[34,26], height:18, anchor:[-39,22,-28], focus:[-39,6,-26], width:81, rotation:.18 },
  'after-gallery': { position:[43,0,-22], footprint:[35,26], height:14, anchor:[43,18,-21], focus:[43,5,-20], width:81, rotation:-.22 },
  'fabrication-lab': { position:[47,0,20], footprint:[34,26], height:15, anchor:[47,20,18], focus:[48,5,22], width:81, rotation:-.13 },
  architecture: { position:[2,0,-40], footprint:[35,24], height:21, anchor:[2,23,-41], focus:[4,7,-40], width:84, rotation:.13 },
  media: { position:[-49,0,11], footprint:[32,26], height:23, anchor:[-49,25,10], focus:[-48,8,11], width:81, rotation:.26 },
  about: { position:[-2,0,0], footprint:[28,24], height:12, anchor:[-2,15,0], focus:[-2,4,0], width:73 },
  'dustling-town': { position:[-30,0,34], footprint:[10,7], height:8, anchor:[-30,10,34], focus:[-30,3.5,34], width:58 },
}
