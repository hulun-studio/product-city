import { CatmullRomCurve3, Vector3 } from 'three'
import type { PlanPoint } from '../geometry'

export function pathway(points: PlanPoint[], closed = false) {
  return new CatmullRomCurve3(points.map(([x,z])=>new Vector3(x,0,z)),closed,'centripetal')
}

export const promenade = pathway([[-28,4],[-24,-15],[-8,-21],[12,-19],[27,-9],[27,10],[14,19],[-8,21],[-22,16]],true)
export const approaches = [
  pathway([[-23,-15],[-28,-13],[-35,-14]]),
  pathway([[26,-10],[32,-9],[40,-9]]),
  pathway([[26,10],[31,16],[34,22]]),
  pathway([[2,-20],[4,-24],[6,-28]]),
  pathway([[-28,4],[-34,8],[-37,12]]),
  pathway([[13,19],[12,22],[12,24]]),
  pathway([[2,-20],[2,-16],[0,-12]]),
  pathway([[-8,21],[-8,15],[-6,11]]),
  pathway([[14,18],[10,13],[9,8]]),
]

export const edgeWalk = pathway([[-23,16],[-32,25],[-49,33],[-59,24],[-61,11]])

export function ribbon(curve: ReturnType<typeof pathway>, width: number, segments: number) {
  const sides: [PlanPoint[],PlanPoint[]]=[[],[]]
  for(let i=0;i<=segments;i++) {
    const p=curve.getPoint(i/segments), d=curve.getTangent(i/segments)
    sides[0].push([p.x-d.z*width/2,p.z+d.x*width/2])
    sides[1].push([p.x+d.z*width/2,p.z-d.x*width/2])
  }
  return sides
}
