import { AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, Color, Group, Mesh, PerspectiveCamera, Points, PointsMaterial, RingGeometry, MeshBasicMaterial, Scene, ShaderMaterial, SphereGeometry, SRGBColorSpace, TextureLoader, Vector3, CircleGeometry, DoubleSide } from 'three'
import { createRenderer, dispose, fit, governor, loop } from './core'

/** Ghaziabad. Accurate enough for a globe; directions use the address, not this point. */
const LAT = 28.67, LON = 77.44, rad = Math.PI / 180
const at = (lat: number, lon: number, R: number) => new Vector3(R * Math.cos(lat * rad) * Math.sin(lon * rad), R * Math.sin(lat * rad), R * Math.cos(lat * rad) * Math.cos(lon * rad))
const ease = (t: number) => t * t * (3 - 2 * t)

export function createGlobe(canvas: HTMLCanvasElement, lite: boolean, onReady: () => void) {
  const el = canvas.parentElement!, r = createRenderer(canvas, lite ? 1.5 : 2), scene = new Scene(), cam = new PerspectiveCamera(35, 1, 0.01, 50)
  const world = new Group(); scene.add(world)
  const tl = new TextureLoader(), size = lite ? 2048 : Math.min(4096, r.capabilities.maxTextureSize)
  let p = 0, target = 0, ready = false, dead = false
  const mat = new ShaderMaterial({
    uniforms: { night: { value: null }, day: { value: null }, sun: { value: new Vector3(-0.7, 0.35, 0.6).normalize() }, glow: { value: 0 } },
    vertexShader: 'varying vec2 u;varying vec3 n,v;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec2 u;varying vec3 n,v;uniform sampler2D night,day;uniform vec3 sun;uniform float glow;
      void main(){vec3 D=texture2D(day,u).rgb,N=texture2D(night,u).rgb;float g=dot(D,vec3(.3,.59,.11));
        float land=smoothstep(-.02,.06,D.r-D.b*.72);
        vec3 base=mix(vec3(.0025,.0042,.0095),vec3(.004,.005,.008)+mix(vec3(g)*.1,D*D*.62+D*.05,.8),land);
        float s=dot(n,sun),l=.13+1.25*smoothstep(-.15,.95,s);float h=pow(max(dot(reflect(-sun,n),v),0.),26.)*(1.-land)*.07;float c=smoothstep(.02,.2,dot(N,vec3(.34,.4,.26)));
        vec3 city=c*vec3(1.,.72,.34)*(1.7+glow);float f=pow(1.-max(dot(n,v),0.),3.2);
        gl_FragColor=vec4(base*l+city+h*vec3(.75,.85,1.)+f*vec3(.16,.28,.58)*(.12+1.1*smoothstep(-.35,.7,s)),1.);
        #include <colorspace_fragment>
      }`,
  })
  const load = (f: string) => tl.loadAsync(f).then((t) => { t.colorSpace = SRGBColorSpace; t.anisotropy = lite ? 4 : 8; return t })
  Promise.all([load(`/earth/night-${size}.webp`), load('/earth/day.webp')]).then(([n, d]) => { if (dead) return; mat.uniforms.night.value = n; mat.uniforms.day.value = d; ready = true; onReady() }).catch(() => {})
  const seg = lite ? 64 : 128, globe = new Mesh(new SphereGeometry(1, seg, seg / 2), mat); globe.rotation.y = -Math.PI / 2; world.add(globe)
  const air = new Mesh(new SphereGeometry(1.13, 64, 32), new ShaderMaterial({ side: BackSide, transparent: true, uniforms: { sun: mat.uniforms.sun }, depthWrite: false, blending: AdditiveBlending,
    vertexShader: 'varying vec3 n,v;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);v=normalize(cameraPosition-w.xyz);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: 'varying vec3 n,v;uniform vec3 sun;void main(){float f=pow(max(dot(-n,v),0.),3.6)*2.4*(.14+smoothstep(-.4,.7,dot(n,sun)));gl_FragColor=vec4(vec3(.36,.54,.95)*f,f);}' })); scene.add(air)
  // marker
  const here = at(LAT, LON, 1.001), pin = new Group(); pin.position.copy(here); pin.lookAt(here.clone().multiplyScalar(2)); world.add(pin)
  const gold = (o: number) => new MeshBasicMaterial({ color: new Color('#ffd27a'), transparent: true, opacity: o, side: DoubleSide, depthWrite: false, blending: AdditiveBlending })
  const dot = new Mesh(new CircleGeometry(0.0042, 32), gold(1)); pin.add(dot)
  const rings = [0, 1, 2].map(() => { const m = new Mesh(new RingGeometry(0.93, 1, 64), gold(0)); pin.add(m); return m })
  // stars
  const S = lite ? 500 : 1100, sp = new Float32Array(S * 3)
  for (let i = 0; i < S; i++) { const v = new Vector3().randomDirection().multiplyScalar(18 + Math.random() * 8); sp.set([v.x, v.y, v.z], i * 3) }
  const stars = new Points(new BufferGeometry().setAttribute('position', new BufferAttribute(sp, 3)), new PointsMaterial({ size: 0.045, color: '#dfe6f5', transparent: true, opacity: 0.8 })); scene.add(stars)
  const ro = new ResizeObserver(() => fit(r, cam, el)); ro.observe(el)
  const pace = governor(r, () => fit(r, cam, el))
  let idle = 0
  const stop = loop(el, (t, dt) => {
    if (!ready) return
    p += (target - p) * (1 - Math.exp(-dt * 6))
    const turn = ease(Math.min(1, p / 0.45)), zoom = ease(Math.min(1, Math.max(0, (p - 0.12) / 0.78)))
    idle += dt * 0.12 * (1 - turn)
    // spin so Ghaziabad faces the camera, then lean its latitude to the middle
    world.rotation.set(LAT * rad * turn, -(LON * rad) + (1 - turn) * (2.6 + idle), 0, 'XYZ')
    const narrow = Math.max(1, 0.95 / cam.aspect)
    cam.position.set(0, 0, 1 + (3.1 * narrow - 0.55) * Math.pow(1 - zoom, 1.7) + 0.55 * Math.pow(narrow, 0.7))
    const side = cam.aspect > 1.1 ? (1 - zoom) * -0.42 : 0
    cam.position.x = side; world.position.y = air.position.y = cam.aspect > 1.1 ? 0 : (1 - zoom) * -0.12
    mat.uniforms.glow.value = zoom * 0.5
    const m = Math.min(1, Math.max(0, (p - 0.5) / 0.3)); dot.scale.setScalar(Math.max(0.001, m)); (dot.material as MeshBasicMaterial).opacity = m
    rings.forEach((q, i) => { const k = (t * 0.45 + i / 3) % 1; q.scale.setScalar(0.006 + k * 0.05); (q.material as MeshBasicMaterial).opacity = m * (1 - k) * 0.9 })
    stars.rotation.y = t * 0.004 + p * 0.5
    r.render(scene, cam); pace(dt)
  })
  return { set: (v: number) => { target = v }, destroy() { dead = true; stop(); ro.disconnect(); mat.uniforms.night.value?.dispose(); mat.uniforms.day.value?.dispose(); dispose(scene, r) } }
}
