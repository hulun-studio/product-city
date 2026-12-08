import { ellipse, Model, type MaterialName, type PlanPoint } from '../geometry'

function circularFloor(m: Model, rx: number, rz: number, material: MaterialName) {
  m.slab('pathEdge', ellipse(rx+.55,rz+.45),.015,.14)
  m.slab(material, ellipse(rx,rz),.15,.13)
}

function arch(m: Model, x: number, y: number, z: number, width: number, rise: number, depth: number, color: MaterialName) {
  const points: PlanPoint[]=Array.from({length:21},(_,i)=>{
    const t=i*Math.PI/20
    return [Math.cos(t)*width/2,Math.sin(t)*rise]
  })
  for(let i=0;i<20;i++) {
    const [a,b]=points[i], [c,d]=points[i+1]
    const ra=a*.82, rb=b*.84, rc=c*.82, rd=d*.84
    m.quad(color,[x+a,y+b,z],[x+c,y+d,z],[x+rc,y+rd,z],[x+ra,y+rb,z])
    m.quad(color,[x+a,y+b,z],[x+a,y+b,z-depth],[x+c,y+d,z-depth],[x+c,y+d,z])
    m.quad(color,[x+ra,y+rb,z],[x+rc,y+rd,z],[x+rc,y+rd,z-depth],[x+ra,y+rb,z-depth])
  }
  for(const sign of [-1,1]) m.roundBox(color,x+sign*width*.455,.18,z-depth/2,width*.09,y-.16,depth,.18)
}

function barrel(m: Model, x: number, z: number, w: number, d: number, base: number, rise: number, outer: MaterialName, seam: MaterialName) {
  const section=Array.from({length:19},(_,i)=>{
    const t=i*Math.PI/18
    return [x+Math.cos(t)*w*.5,base+Math.sin(t)*rise] as const
  })
  for(let i=0;i<18;i++) {
    const [a,b]=section[i], [c,e]=section[i+1]
    m.quad(i%4===0?seam:outer,[a,b,z-d/2],[c,e,z-d/2],[c,e,z+d/2],[a,b,z+d/2])
    m.beam(seam,[a,b,z+d/2],[c,e,z+d/2],.26)
    m.triangle(outer,[x,base,z-d/2],[a,b,z-d/2],[c,e,z-d/2])
  }
}

export const mobilityTrack = { x:0, z:0, rx:21.55, rz:10.96 }

export function tinyCar(m: Model, paint: MaterialName) {
  m.roundBox('ink',0,.23,0,4.05,.54,1.87,.45)
  m.roundBox(paint,0,.54,0,4.36,.59,1.96,.48)
  m.sculpt('lagoon',[[.03,0],[1,0],[.94,.28],[.66,.53],[0,.53]],[-.17,1.09,0],[1.22,1,.76])
  m.roundBox(paint,-.29,1.56,0,1.14,.13,1.23,.2)
  for (const x of [-1.34,1.31]) for (const z of [-.97,.97]) {
    m.ring('ink',[x,.42,z],.3,.105)
    m.smooth('stone',[x,.42,z*1.04],[.17,.17,.055])
  }
  for(const z of [-.56,.56]) m.roundBox('ivory',2.06,.82,z,.22,.18,.32,.1)
}

function mobility(m: Model) {
  circularFloor(m,25.8,14.5,'cream')
  m.slab('roadEdge',ellipse(24.25,13.2),.28,.15,[ellipse(17.7,8.78)])
  m.slab('road',ellipse(23.87,12.86),.43,.035,[ellipse(18.1,9.04)])
  for(let i=0;i<22;i++) {
    const t=i*Math.PI/11, x=Math.cos(t)*21.55,z=Math.sin(t)*10.96
    m.box('cream',x,.487,z,1.32,.035,.15,-Math.atan2(Math.cos(t)*10.96,-Math.sin(t)*21.55))
  }
  m.slab('peach',ellipse(17.4,8.38),.27,.24)
  m.slab('plaza',ellipse(14.8,7.15,0,-.55),.51,.2)
  m.sculpt('lagoon',[[0,0],[.9,0],[1,.5],[.99,4.55],[.86,5.0],[0,5.12]],[0,.53,-1.7],[13.9,1,5.3])
  m.sculpt('teal',[[0,0],[.9,0],[1,.18],[1,1.8],[.85,2.3],[0,2.4]],[0,2.2,-1.4],[13.92,1,5.42])
  for(const x of [-7.1,0,7.1]) {
    m.roundBox('ivory',x,.66,3.72,4.64,3.85,.45,1.32)
    m.roundBox('aqua',x,1.0,4.01,4.03,2.96,.21,1.1)
    m.box('cream',x,1.68,4.17,3.06,.17,.18)
  }
  m.sculpt('tomato',[[0,0],[.83,0],[1,.35],[1,.67],[0,.72]],[0,5.62,-1.45],[19.4,1,9.06])
  m.sculpt('peach',[[0,0],[1,0],[1,.37],[.965,.95],[.83,1.96],[.53,3.3],[.24,3.85],[0,3.92]],[0,6.14,-1.45],[19.55,1,9.08])
  m.sculpt('cream',[[.986,0],[1,.08],[1,.31],[.989,.43]],[0,6.14,-1.45],[19.63,1,9.15])
  m.sculpt('coral',[[0,0],[1,0],[.96,.27],[.66,.9],[0,1]],[0,9.1,-2.35],[9.55,1,3.36])
  m.sculpt('cream',[[.80,0],[1,.14],[.998,.33],[.80,.40]],[0,9.4,-2.20],[7.8,1,2.69])
  m.sculpt('teal',[[0,0],[.93,0],[1,.15],[.83,.52],[0,.56]],[0,9.63,-2.2],[6.41,1,2.04])
  for(let i=0;i<5;i++) m.roundBox(i%2?'ivory':'aqua',-4.05+i*2.05,10.09,-2.2,1.08,.15,1.57,.4,-.09)
  for(const x of [-14,14]) {
    m.beam('ivory',[x*.91,.56,3.96],[x,6.29,4.66],.68)
    m.smooth('cream',[x*.91,.6,3.96],[.82,.4,.82])
  }
  for(const x of [-19,19]) m.sculpt('teal',[[0,0],[1,0],[.94,.36],[0,.4]],[x,.29,9.58],[1.7,1,1.2])
}

function studio(m: Model) {
  circularFloor(m,16.4,11.65,'pink')
  m.roundBox('indigo',-5,.26,-1,17,8.35,15.35,4,.05)
  m.roundBox('violet',-5,.57,-.8,16.6,7.42,15.4,4,.05)
  m.roundBox('lilac',-4.6,8.0,-1.4,18.35,1.13,17,5,.06)
  m.roundBox('pink',-6.8,9.07,-2.65,13.1,1.2,13.5,4,.12)
  m.roundBox('indigo',-8,10.2,-3.55,8.45,4.12,8.6,3,.12)
  m.roundBox('violet',-8.1,14.28,-3.55,9.7,.63,9.2,3,.12)
  m.roundBox('cream',6.6,.26,-1.7,12,5.4,13,3.7,-.05)
  m.roundBox('coral',6.6,5.46,-1.05,13.3,1.07,14.4,4,-.05)
  m.roundBox('pink',6.6,6.47,-1.6,11,.82,11.9,4,-.05)
  m.roundBox('lagoon',6.1,.3,4.61,3.6,3.91,.35,1.7)
  for(const [i,color] of (['aqua','yellow','pink','coral'] as const).entries()) {
    m.smooth('indigo',[-10.8+i*3.7,4.69,6.86],[1.43,1.52,.44])
    m.smooth(color,[-10.8+i*3.7,4.69,7.12],[1.1,1.19,.24])
  }
  m.smooth('cream',[-7.95,11.85,.8],[1.8,1.55,.46])
  m.smooth('blue',[-7.95,11.85,1.07],[1.31,1.1,.23])
  for(const [i,c] of (['coral','yellow','ivory','aqua'] as const).entries()) {
    m.ellipsoid(c,[9.3+i*.73,1.0+i*1.22,7.65],[1.36,.67,1.3],1,[.28,i*.57,-.25])
  }
}

function gallery(m: Model) {
  circularFloor(m,17.12,11.5,'cream')
  m.roundBox('tomato',-1.6,.23,-3.5,25.1,6.85,13.7,3.0)
  m.roundBox('coral',-1.6,.39,-3.22,24.65,6.37,13.65,2.9)
  barrel(m,-1.6,-3.7,25.4,13.5,6.35,5.32,'peach','cream')
  for(const x of [-9.6,-2.25,5.1]) {
    m.roundBox('jam',x,.22,3.58,5.95,4.5,.28,1.2)
    m.smooth('jam',[x,4.47,3.59],[2.95,2.22,.22])
    arch(m,x,4.38,4.0,7.05,3.03,1.7,'ivory')
    m.roundBox('peach',x,.17,5.24,5.15,.17,2.5,.3)
  }
  m.slab('teal',ellipse(3.6,2.5,11.5,6.24),.28,.28)
  m.sculpt('indigo',[[0,0],[1,0],[.93,.26],[0,.32]],[11.5,.52,6.24],[2.5,1,1.78])
  m.ring('violet',[11.55,3.17,6.24],2.14,.43,[.12,.27,-.43],Math.PI*1.69)
  m.smooth('yellow',[11.51,3.22,6.28],[.89,.89,.89])
  m.roundBox('peach',-13,.27,7.35,4.9,.45,1.16,.25,.16)
}

function workshop(m: Model) {
  circularFloor(m,17.75,11.9,'stepping')
  m.roundBox('lagoon',-3.15,.27,-2.73,23.25,5.68,14.45,2.16)
  m.roundBox('teal',-2.96,.5,-2.47,22.95,5.24,14.6,2.16)
  barrel(m,-3.14,-2.75,24.35,15.1,5.48,5.2,'teal','aqua')
  m.roundBox('ink',-6.05,.29,4.95,10.0,4.61,.34,2.3)
  arch(m,-6.05,3.1,5.32,11.25,4.2,1.16,'yellow')
  m.roundBox('cream',3.25,2.27,4.91,4.6,2.13,.36,.89)
  m.roundBox('indigo',3.25,2.49,5.13,3.95,1.65,.14,.65)
  m.sculpt('indigo',[[0,0],[1,0],[1,.47],[.83,.57],[0,.57]],[10.23,.28,7.23],[2.38,1,1.83])
  m.cylinder('gold',10.23,1.21,7.23,.95,.84,16)
  m.beam('yellow',[10.22,1.55,7.23],[9.12,4.65,6.83],.88)
  m.smooth('coral',[9.12,4.65,6.83],[.64,.64,.64])
  m.beam('yellow',[9.12,4.65,6.83],[12.33,5.32,6.62],.76)
  m.smooth('coral',[12.33,5.32,6.62],[.54,.54,.54])
  m.beam('ink',[12.33,5.32,6.62],[12.95,3.92,6.62],.28)
  for(let i=0;i<9;i++) {
    m.ring(i%3?'cream':'peach',[13.25,.57+.23*i,6.58],1.55-.51*Math.sin(i*.29),.135,[-Math.PI/2,0,0])
  }
  for(const [i,c] of (['coral','peach','yellow'] as const).entries()) m.roundBox(c,-12+.61*i,.33,7.86+.82*i,2.55,.84,1.88,.3,.1*i)
}

function architecture(m: Model) {
  circularFloor(m,17.6,11.8,'plaza')
  const tower=[[-8.5,-.7,5.6,12.6],[1.8,-2.8,4.3,17.8],[9.0,2.65,4.5,8.1]] as const
  for(const [i,[x,z,r,h]] of tower.entries()) {
    const body=(['tomato','indigo','lagoon'] as const)[i]
    const cap=(['coral','violet','teal'] as const)[i]
    m.sculpt(body,[[0,0],[1,0],[1,.72],[.91,.86],[.85,.91],[0,.92]],[x,.26,z],[r,h,r*.86])
    for(let floor=1;floor<=3;floor++) {
      const s=1.11-floor*.065
      m.sculpt(floor%2?'ivory':cap,[[0,0],[1,0],[1,.32],[.93,.66],[0,.66]],[x,h*(.18*floor+.09),z],[r*s,1,r*s*.865])
    }
    m.sculpt(cap,[[0,0],[.92,0],[1,.21],[.93,.58],[.67,1.2],[0,1.4]],[x,h*.92,z],[r*.91,1,r*.80])
    for(const [j,offset] of [-.44,0,.44].entries()) {
      const front=z+Math.sqrt(1-offset*offset)*r*.84
      m.roundBox('cream',x+offset*r,h*(.28+.055*j),front,1.09,h*.16,.27,.45)
      m.roundBox(i===0?'pink':i===1?'lilac':'aqua',x+offset*r,h*(.30+.055*j),front+.17,.74,h*.124,.17,.35)
    }
  }
  const ribbon: [number,number,number][] = Array.from({length:29},(_,i)=>{
    const t=-2.44+i*.103
    return [1.8+Math.cos(t)*5.14,4.8+i*.31,-2.8-Math.sin(t)*5.03]
  })
  for(let i=0;i<ribbon.length-1;i++) m.beam(i%7===0?'peach':'cream',ribbon[i],ribbon[i+1],.37,.58)
  for(const j of [3,10,17,24]) {
    const [x,y,z]=ribbon[j]
    m.beam('lilac',[x,y,z],[1.8+(x-1.8)*.72,y+.12,-2.8+(z+2.8)*.72],.22)
  }
  m.ring('peach',[-8.44,13.34,-.75],2.17,.31,[1.20,-.43,.33],Math.PI*1.7)
  for(const [x,z] of [[-13,5],[-10.6,7.1],[-7.7,8.4],[-3.91,8.65]]) m.cylinder('ivory',x,1.73,z,.38,2.97,12)
  m.slab('cream',ellipse(7.0,2.46,-8.5,6.65,0,Math.PI*2,36),3.18,.49)
  for(let i=0;i<6;i++) m.roundBox(i%2?'coral':'cream',5.7,.23+i*.43,7.5,4-i*.27,.37,2.95-i*.16,.35,i*.43)
}

function media(m: Model) {
  circularFloor(m,16.3,11,'peach')
  m.sculpt('indigo',[[0,0],[.95,0],[1,.55],[1,5.4],[.94,6.15],[0,6.26]],[-2,.26,-.38],[10.95,1,7.3])
  m.sculpt('lilac',[[0,0],[.94,0],[1,.34],[.99,1],[.78,1.7],[0,2.2]],[-2,6.22,-.38],[11.5,1,7.8])
  m.sculpt('pink',[[.88,0],[1,.25],[.99,.67],[.86,.74]],[-2,6.34,-.38],[11.64,1,7.84])
  m.roundBox('aqua',-2,.33,6.99,5.65,4.71,.48,2.8)
  m.smooth('ivory',[-2,3.27,7.28],[1.04,1.02,.15])
  m.triangle('indigo',[-2.3,2.74,7.43],[-1.42,3.28,7.43],[-2.3,3.82,7.43])
  m.beam('cream',[-.7,8.22,-1.7],[-.11,12.54,-1.91],.76)
  m.sculpt('violet',[[0,0],[1,1.85],[1.01,2.1],[.98,2.27],[.89,2.3],[0,.34]],[-.15,12.2,-2.12],[4.7,1,4.7],[.79,0,-.33])
  m.beam('yellow',[-.58,12.86,-2.34],[.1,15.32,.03],.28)
  m.smooth('peach',[.1,15.32,.03],[.7,.7,.7])
  m.ring('coral',[9.35,3.64,3.75],2.13,.43,[.16,.4,.12],Math.PI*1.67)
  m.smooth('cream',[9.52,3.79,3.75],[.88,.88,.88])
  m.slab('tomato',ellipse(2.7,1.8,9.4,3.75),.28,.46)
}

function arrival(m: Model) {
  circularFloor(m,14.65,12.48,'plaza')
  m.slab('peach',ellipse(13.64,11.5),.28,.13,[ellipse(12.63,10.46)])
  m.slab('cream',ellipse(5.45,4.44),.28,.31)
  m.slab('aqua',ellipse(4.87,3.86),.589,.06)
  m.sculpt('ivory',[[0,0],[1,0],[.98,.52],[.79,.65],[0,.81]],[0,.64,0],[2.2,1,1.86])
  m.ring('coral',[0,5.06,0],3.1,.50,[.04,-.23,-.28],Math.PI*1.8)
  m.ring('gold',[.25,5.31,.08],2.62,.24,[.24,.42,.53],Math.PI*1.7)
  m.ellipsoid('yellow',[.15,5.08,.13],[1.14,1.62,1.08],1,[.09,.35,.13])
  m.beam('cream',[0,1.1,0],[0,2.2,0],.48)
  for(let i=0;i<14;i++) {
    const t=i*Math.PI/7
    m.box(i%3?'cream':'coral',Math.cos(t)*8.05,.31,Math.sin(t)*6.92,1.35,.058,.29,-t+Math.PI/2)
  }
  for(const x of [-8.2,8.2]) {
    m.roundBox('wood',x,0,5.56,3.55,.72,.91,.35,-x*.06)
    m.roundBox('pink',x,.71,5.57,3.58,.26,1.02,.34,-x*.06)
  }
}

function memoryAtelier(m: Model) {
  const disc=ellipse(4.05,3.04,-.45,.05,0,Math.PI*2,24)
  const apertures=[[-1.65,-.67],[-1.65,.8],[.02,-.67],[.02,.8]]
    .map(([x,z])=>ellipse(.39,.36,x,z,0,Math.PI*2,10))
  m.slab('cream',ellipse(4.85,3.45,0,.08,0,Math.PI*2,24),.02,.24)
  m.slab('wood',ellipse(3.32,2.59,-.55,.04,0,Math.PI*2,24),.26,2.76)
  m.slab('wood',disc,3.04,.32,apertures)
  m.slab('coral',disc,3.36,.48,apertures)
  m.slab('cream',disc,3.84,.075,[ellipse(3.82,2.81,-.45,.05,0,Math.PI*2,24)])
  m.slab('gold',ellipse(1.7,1.17,.62,2,0,Math.PI*2,16),.27,.17)
  m.roundBox('cream',.62,.43,2.51,1.80,1.8,.58,.28)
  m.roundBox('lagoon',.62,.58,2.82,1.25,1.34,.15,.19)
  m.box('gold',.98,1.09,2.92,.12,.12,.11)
  m.beam('gold',[-3.57,.29,1.74],[-.6,4.04,1.95],.56)
  m.beam('gold',[-.58,4.01,1.95],[1.25,5.93,1.86],.48)
  m.beam('cream',[1.20,5.91,1.86],[1.57,6.42,1.82],.32)
  m.ellipsoid('wood',[1.58,6.43,1.82],[.12,.17,.1],0)
  m.sculpt('lagoon',[[0,0],[.69,.08],[1,.65],[.91,1.47],[.54,2.36],[.24,3],[0,3.39]],[2.55,3.34,-.8],[1.62,1.29,1.21],undefined,14)
  m.ellipsoid('cream',[2.64,4.67,.10],[.47,.67,.21],1,[.08,0,-.25])
  m.ellipsoid('gold',[2.69,4.62,.26],[.27,.42,.14],0,[.08,0,-.25])
  m.ellipsoid('cream',[2.83,5.61,-.47],[.13,.35,.11],0,[.13,0,-.26])
  m.ellipsoid('gold',[3.24,.53,2.37],[.31,.29,.31],0)
}

export const buildingDesigns: Record<string, (model: Model) => void> = {
  carpet: mobility, renderpilot: studio, 'after-gallery': gallery, 'fabrication-lab': workshop,
  architecture, media, about: arrival, 'dustling-town': memoryAtelier,
}
