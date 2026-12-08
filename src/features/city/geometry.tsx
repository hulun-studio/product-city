import { useEffect, useMemo } from 'react'
import { BoxGeometry, BufferGeometry, CylinderGeometry, DoubleSide, Euler, ExtrudeGeometry, Float32BufferAttribute, IcosahedronGeometry, LatheGeometry, Matrix4, MeshStandardMaterial, Quaternion, Shape, SphereGeometry, TorusGeometry, Vector2, Vector3 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const colors = {
  cream:'#ffe2a5', ivory:'#fff0d1', peach:'#f6a771', coral:'#e76960', tomato:'#bb4e5b', jam:'#863f64',
  pink:'#f19eae', yellow:'#f9c655', gold:'#da9048', violet:'#856cd4', lilac:'#b29ae8', indigo:'#4a55a5',
  blue:'#73b9df', aqua:'#64c1be', teal:'#2b9e98', lagoon:'#237b81', ink:'#34496a', wood:'#8d515f', bark:'#91605a',
  grass:'#80b950', lime:'#a6ca56', moss:'#5ca878', meadow:'#8fc477', deepGreen:'#33876e', leaf:'#49a280',
  path:'#f7d5a0', pathEdge:'#dcaa79', stepping:'#f3bb9c', plaza:'#edac9a', road:'#69a8a5', roadEdge:'#3d8389',
  stone:'#b18db2', periwinkle:'#8f93c4', slate:'#626fa1', mauve:'#a777a6', dusk:'#535989', shell:'#d5a5b9',
}
export type MaterialName = keyof typeof colors
export const materials = Object.fromEntries(Object.entries(colors).map(([name, color]) => [name, new MeshStandardMaterial({ color, roughness: .91, side: DoubleSide })])) as Record<MaterialName, MeshStandardMaterial>
const paintedMaterial = new MeshStandardMaterial({ vertexColors:true, roughness:.91, side:DoubleSide })
export type PlanPoint = [number, number]
type XYZ = [number, number, number]

export class Model {
  private parts = new Map<MaterialName, BufferGeometry[]>()

  add(material: MaterialName, source: BufferGeometry, pos: XYZ = [0,0,0], turn: XYZ = [0,0,0]) {
    const matrix = new Matrix4().compose(new Vector3(...pos), new Quaternion().setFromEuler(new Euler(...turn)), new Vector3(1,1,1))
    source.applyMatrix4(matrix)
    const geo = source.index ? source.toNonIndexed() : source
    if (geo !== source) source.dispose()
    for (const key of Object.keys(geo.attributes)) if (key !== 'position' && key !== 'normal') geo.deleteAttribute(key)
    const group = this.parts.get(material) ?? []
    group.push(geo)
    this.parts.set(material, group)
  }

  box(material: MaterialName, x: number, y: number, z: number, w: number, h: number, d: number, ry = 0) {
    this.add(material, new BoxGeometry(w,h,d), [x,y,z], [0,ry,0])
  }

  cylinder(material: MaterialName, x: number, y: number, z: number, radius: number, h: number, segments = 14, bottom = radius) {
    this.add(material, new CylinderGeometry(radius,bottom,h,segments), [x,y,z])
  }

  ellipsoid(material: MaterialName, pos: XYZ, size: XYZ, detail = 1, turn: XYZ = [0,0,0]) {
    const geometry = new IcosahedronGeometry(1, detail)
    this.add(material, geometry.scale(...size), pos, turn)
  }

  smooth(material: MaterialName, pos: XYZ, size: XYZ, turn: XYZ = [0,0,0]) {
    this.add(material, new SphereGeometry(1, 22, 10).scale(...size), pos, turn)
  }

  sculpt(material: MaterialName, profile: PlanPoint[], pos: XYZ, scale: XYZ = [1,1,1], turn: XYZ = [0,0,0], segments=28) {
    this.add(material, new LatheGeometry(profile.map(([r,y])=>new Vector2(r,y)),segments).scale(...scale), pos, turn)
  }

  ring(material: MaterialName, pos: XYZ, radius: number, tube: number, turn: XYZ = [0,0,0], arc=Math.PI*2) {
    this.add(material,new TorusGeometry(radius,tube,7,40,arc),pos,turn)
  }

  roundBox(material: MaterialName, x: number, y: number, z: number, w: number, h: number, d: number, radius: number, angle = 0) {
    const s = new Shape()
    const a=w/2,b=d/2,r=Math.min(radius,a,b)
    s.moveTo(-a+r,-b); s.lineTo(a-r,-b); s.quadraticCurveTo(a,-b,a,-b+r)
    s.lineTo(a,b-r); s.quadraticCurveTo(a,b,a-r,b); s.lineTo(-a+r,b)
    s.quadraticCurveTo(-a,b,-a,b-r); s.lineTo(-a,-b+r); s.quadraticCurveTo(-a,-b,-a+r,-b)
    const geometry=new ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:6}).rotateX(-Math.PI/2)
    this.add(material,geometry,[x,y,z],[0,angle,0])
  }

  triangle(material: MaterialName, a: XYZ, b: XYZ, c: XYZ) {
    const geo = new BufferGeometry().setAttribute('position', new Float32BufferAttribute([...a,...b,...c],3))
    geo.computeVertexNormals()
    this.add(material,geo)
  }

  slab(material: MaterialName, points: PlanPoint[], y: number, depth: number, holes: PlanPoint[][] = []) {
    const shape = new Shape(points.map(([x,z]) => new Vector2(x,-z)))
    for (const loop of holes) shape.holes.push(new Shape(loop.map(([x,z]) => new Vector2(x,-z))))
    this.add(material, new ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 1 }), [0,y,0], [-Math.PI/2,0,0])
  }

  beam(material: MaterialName, a: XYZ, b: XYZ, width: number, depth = width) {
    const start = new Vector3(...a), end = new Vector3(...b)
    const direction = end.clone().sub(start)
    const rotation = new Euler().setFromQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0,1,0), direction.clone().normalize()))
    const mid = start.add(end).multiplyScalar(.5)
    this.add(material, new BoxGeometry(width,direction.length(),depth), [mid.x,mid.y,mid.z], [rotation.x,rotation.y,rotation.z])
  }

  quad(material: MaterialName, a: XYZ, b: XYZ, c: XYZ, d: XYZ) {
    const geo = new BufferGeometry().setAttribute('position', new Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3))
    geo.computeVertexNormals()
    this.add(material,geo)
  }

  finish() {
    return Array.from(this.parts, ([name, entries]) => {
      const geometry = mergeGeometries(entries)
      for (const item of entries) item.dispose()
      return { name, geometry }
    })
  }
}

export function BuiltModel({ build, shadow = true, batchColors = false }: { build: (model: Model) => void; shadow?: boolean; batchColors?:boolean }) {
  const parts = useMemo(() => {
    const model = new Model()
    build(model)
    const parts=model.finish()
    if(!batchColors) return parts.map(({name,geometry})=>({name,geometry,material:materials[name]}))
    for(const {name,geometry} of parts) {
      const color=materials[name].color
      const values=new Float32Array(geometry.getAttribute('position').count*3)
      for(let i=0;i<values.length;i+=3) {
        values[i]=color.r; values[i+1]=color.g; values[i+2]=color.b
      }
      geometry.setAttribute('color',new Float32BufferAttribute(values,3))
    }
    const geometry=mergeGeometries(parts.map(part=>part.geometry))
    for(const part of parts) part.geometry.dispose()
    return [{name:'painted',geometry,material:paintedMaterial}]
  }, [build,batchColors])
  useEffect(() => () => { for (const { geometry } of parts) geometry.dispose() }, [parts])
  return <>{parts.map(({ name, geometry, material }) => <mesh key={name} geometry={geometry} material={material} castShadow={shadow} receiveShadow dispose={null} />)}</>
}

export function ellipse(rx: number, rz: number, cx = 0, cz = 0, from = 0, to = Math.PI * 2, steps = 40): PlanPoint[] {
  return Array.from({length: steps + 1}, (_,i) => {
    const theta = from + (to-from)*i/steps
    return [cx + Math.cos(theta)*rx, cz + Math.sin(theta)*rz]
  })
}

export function octagon(w: number, d: number, corner: number, x = 0, z = 0): PlanPoint[] {
  const a = w/2, b = d/2
  return [[-a+corner,-b],[a-corner,-b],[a,-b+corner],[a,b-corner],[a-corner,b],[-a+corner,b],[-a,b-corner],[-a,-b+corner]].map(([px,pz]) => [px+x,pz+z])
}
