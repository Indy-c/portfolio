"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, type ReactNode } from "react";
import { AdditiveBlending, MathUtils, type Group, type ShaderMaterial } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Variant = "inspect" | "closing";
type SceneProps = {
  active: boolean;
  variant: Variant;
  onFailure: () => void;
  onReady: () => void;
};

class Boundary extends Component<
  { onFailure: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Position is a seed for a flowing track, its transverse offset and depth.
const streamVertex = `
uniform float t;
uniform vec2 span;
uniform vec2 tilt;
varying float alpha;
void main(){
  float u=fract(position.x+t*(0.022+0.009*position.z));
  float z=position.z;
  float y=-0.31+0.48*u - 0.065*sin(8.2*u) + 0.024*cos(13.*u+z+t*0.65);
  y+=position.y*(0.4+sin(6.28*u)*0.28) + tilt.y*0.022*z;
  vec3 p=vec3(span.x*(u-.5+tilt.x*0.012*z),span.y*y,z*0.38);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_PointSize=0.85+2.2*pow(0.5+0.5*sin(71.*z+2.*t),8.);
  alpha=(.24+.66*smoothstep(.25,.72,u))*(.68+.30*sin(t*1.6+60.*z));
}`;
const streamFragment = `
varying float alpha;
void main(){
  float r=length(gl_PointCoord-0.5);
  gl_FragColor=vec4(.42,.79,1.,alpha*(1.-smoothstep(.05,.5,r)));
}`;

const vertex = `
varying vec3 local;
varying vec3 n;
varying vec3 eye;
void main(){
  local=position;
  n=normalMatrix*normal;
  vec4 p=modelViewMatrix*vec4(position,1.);
  eye=-p.xyz;
  gl_Position=projectionMatrix*p;
}`;

// Analytic softbox reflections on a bevelled, translucent plate.
const fragment = `
varying vec3 local;
varying vec3 n;
varying vec3 eye;
uniform float time;
uniform float layer;
void main() {
  vec3 N=normalize(n);
  vec3 V=normalize(eye);
  vec3 R=reflect(-V,N);
  float rim=pow(1.-abs(dot(N,V)),3.);
  float sweep=local.x*0.5 + local.z*0.4 + sin(time*.48+layer*.25)*.85;
  float band=pow(max(0.,1.-abs(sweep)),5.);
  float edge=1.6-max(abs(local.x),abs(local.z));
  float bevel=1.-smoothstep(.04,.085,edge);
  float border=exp(-230.*abs(edge-.101)) + .5*exp(-240.*abs(edge-.142));
  float fresnel=pow(abs(dot(R,normalize(vec3(.42,.95,-.15)))),15.);
  float highlight=pow(abs(sin(5.*R.x+R.z+R.y*3.+1.2)),17.);
  float sheen=.4*band+fresnel*.98 + .65*highlight;
  float waves=.006/(.012+abs(local.z-.52*sin(local.x*1.6+time*.62+layer*.35)));
  float shine=bevel*(.27+sheen*1.5+rim*.95)+border+rim*.48+waves*.42;
  vec3 color=vec3(.008,.054,.13)+vec3(.11,.44,.92)*(shine+sheen*.26)+vec3(.88,.96,1.)*pow(shine,3.)*.62;
  gl_FragColor=vec4(color,clamp(.54+shine*.45+band*.16,0.,1.));
}`;

function Sculpture({ variant, active }: Pick<SceneProps, "variant" | "active">) {
  const spin = useRef<Group>(null!);
  const stack = useRef<Group>(null!);
  const stream = useRef<ShaderMaterial>(null!);
  const gesture = useRef({ x: 0, y: 0, start: 0, offset: 0, base: 0, drag: false });
  const elapsed = useRef(0);
  const gap = useRef(1.05);
  const geo = useMemo(() => new RoundedBoxGeometry(3.2, 0.225, 3.2, 7, 0.103), []);
  useEffect(() => () => geo.dispose(), [geo]);
  const seeds = useMemo(() => {
    const points = new Float32Array(2700);
    for (let i = 0; i < points.length; i += 3) {
      points[i] = ((i + 1) * 0.61803399) % 1;
      points[i + 1] = Math.sin(i * 98.9) * (0.1 + 0.6 * Math.pow(Math.sin(i * 7.2), 12));
      points[i + 2] = Math.cos(i * 79.2);
    }
    return points;
  }, []);
  const uniforms = useMemo(
    () => [0, 1, 2, 3].map((layer) => ({ time: { value: 0 }, layer: { value: layer } })),
    [],
  );
  useEffect(() => {
    const g = gesture.current;
    const move = (event: PointerEvent) => {
      g.x = event.clientX / innerWidth - 0.5;
      g.y = event.clientY / innerHeight - 0.5;
      if (g.drag) g.offset = g.base + (event.clientX - g.start) * 0.012;
    };
    const down = (e: PointerEvent) => {
      if (variant !== "inspect" || !(e.target instanceof HTMLCanvasElement)) return;
      g.start = e.clientX;
      g.base = g.offset;
      g.drag = true;
    };
    const up = () => {
      g.drag = false;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [variant]);

  useFrame(({ viewport, size }, delta) => {
    if (!active) return;
    const dt = Math.min(delta, 0.05);
    const t = (elapsed.current += dt);
    const { x, y, offset } = gesture.current;
    const { width: w, height: h } = viewport;
    stream.current.uniforms.t.value = t;
    const { span, tilt } = stream.current.uniforms;
    span.value[0] = w;
    span.value[1] = h;
    tilt.value[0] = x;
    tilt.value[1] = y;
    const compact = size.width <= 800;
    const closing = variant === "closing";
    const scale = Math.min(w * (compact ? 0.17 : closing ? 0.082 : 0.095), h * 0.15);
    const group = spin.current;
    group.scale.setScalar(scale);
    group.position.set(compact ? 0 : w * (closing ? 0.25 : 0.215), 0.08 * Math.sin(t) * scale, 0);
    group.rotation.x = MathUtils.damp(group.rotation.x, 0.39 + y * 0.4, 6, dt);
    group.rotation.z = -0.075 + 0.033 * Math.sin(t * 0.6);
    const layers = stack.current;
    layers.rotation.y = MathUtils.damp(
      layers.rotation.y,
      0.73 + x * 0.55 + offset + Math.sin(t * 0.35) * 0.26,
      9,
      dt,
    );
    gap.current = MathUtils.damp(gap.current, closing ? 0.308 : 0.73, 2.2, dt);
    layers.children.forEach((plate, i) => {
      plate.position.y = (1.5 - i) * gap.current;
      uniforms[i].time.value = t;
    });
  });

  return (
    <>
      <points frustumCulled={false} renderOrder={10}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[seeds, 3]} />
        </bufferGeometry>
        <shaderMaterial
          ref={stream}
          uniforms={{ t: { value: 0 }, span: { value: [1, 1] }, tilt: { value: [0, 0] } }}
          vertexShader={streamVertex}
          fragmentShader={streamFragment}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
      <group ref={spin} rotation={[0.39, 0, -0.075]}>
        <group ref={stack} rotation={[0, 0.73, 0]}>
          {uniforms.map((u, i) => (
            <mesh geometry={geo} key={i} renderOrder={4 - i}>
              <shaderMaterial
                uniforms={u}
                vertexShader={vertex}
                fragmentShader={fragment}
                transparent
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      </group>
    </>
  );
}

export default function Scene({ active, variant, onReady, onFailure }: SceneProps) {
  return (
    <div className="scene" aria-hidden="true">
      <Boundary onFailure={onFailure}>
        <Canvas
          camera={{ position: [0, 0, 10], fov: 32 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          dpr={[1, 1.5]}
          frameloop={active ? "always" : "never"}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", () => {
              if (gl.domElement.isConnected) onFailure();
            }, { once: true });
            onReady();
          }}
        >
          <Sculpture active={active} variant={variant} />
        </Canvas>
      </Boundary>
    </div>
  );
}
