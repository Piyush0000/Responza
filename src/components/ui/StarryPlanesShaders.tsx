"use client";

import React, { forwardRef, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface StarryPlanesShadersProps extends React.HTMLAttributes<HTMLDivElement> {
  speed?: number;
  planeDist?: number;
  furthest?: number;
  fadeFrom?: number;
}

const vertexShaderSource = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
precision highp float;
uniform vec2 iResolution;
uniform float iTime;
uniform float u_speed;
uniform float u_planeDist;
uniform float u_furthest;
uniform float u_fadeFrom;

#define TIME        (iTime * u_speed)
#define RESOLUTION  iResolution
#define ROT(a)      mat2(cos(a), sin(a), -sin(a), cos(a))

const float pi  = 3.14159265359;
const float tau = 6.28318530718;
const vec2 pathA = vec2(0.31, 0.41);
const vec2 pathB = vec2(1.0, 0.70710678118);

vec3 aces_approx(vec3 v) {
  v = max(v, 0.0);
  v *= 0.6;
  float a = 2.51; float b = 0.03;
  float c = 2.43; float d = 0.59; float e = 0.14;
  return clamp((v*(a*v+b))/(v*(c*v+d)+e), 0.0, 1.0);
}

vec3 offset(float z) { return vec3(pathB*sin(pathA*z), z); }
vec3 doffset(float z) { return vec3(pathA*pathB*cos(pathA*z), 1.0); }
vec3 ddoffset(float z) { return vec3(-pathA*pathA*pathB*sin(pathA*z), 0.0); }

vec4 alphaBlend(vec4 back, vec4 front) {
  float w = front.w + back.w*(1.0-front.w);
  vec3 xyz = (front.xyz*front.w + back.xyz*back.w*(1.0-front.w))/(w > 0.0 ? w : 1.0);
  return w > 0.0 ? vec4(xyz, w) : vec4(0.0);
}

float pmin(float a, float b, float k) {
  float h = clamp(0.5+0.5*(b-a)/k, 0.0, 1.0);
  return mix(b, a, h) - k*h*(1.0-h);
}
float pabs(float a, float k) { return -pmin(a, -a, k); }

float star5(vec2 p, float r, float rf, float sm) {
  p = -p;
  const vec2 k1 = vec2(0.809016994375, -0.587785252292);
  const vec2 k2 = vec2(-k1.x, k1.y);
  p.x = abs(p.x);
  p -= 2.0*max(dot(k1,p),0.0)*k1;
  p -= 2.0*max(dot(k2,p),0.0)*k2;
  p.x = pabs(p.x, sm);
  p.y -= r;
  vec2 ba = rf*vec2(-k1.y,k1.x) - vec2(0.0,1.0);
  float h = clamp(dot(p,ba)/dot(ba,ba), 0.0, r);
  return length(p-ba*h) * sign(p.y*ba.x-p.x*ba.y);
}

vec3 palette(float n) { return 0.5+0.5*sin(vec3(0.0,1.0,2.0)+n); }

vec4 plane(vec3 ro, vec3 rd, vec3 pp, vec3 npp, float pd, vec3 cp, vec3 off, float n) {
  float aa = 3.0*pd*distance(pp.xy, npp.xy);
  vec4 col = vec4(0.0);
  vec2 p2 = pp.xy;
  p2 -= offset(pp.z).xy;
  vec2 doff  = ddoffset(pp.z).xz;
  vec2 ddoff = doffset(pp.z).xz;
  float dd = dot(doff, ddoff);
  p2 *= ROT(dd*pi*5.0);
  float d0 = star5(p2, 0.45, 1.6, 0.2)-0.02;
  float d1 = d0-0.01;
  float d2 = length(p2);
  const float colp = pi*100.0;
  float colaa = aa*200.0;
  col.xyz = palette(0.5*n+2.0*d2)*mix(0.5/(d2*d2), 1.0, smoothstep(-0.5+colaa, 0.5+colaa, sin(d2*colp)))/max(3.0*d2*d2, 0.1);
  col.xyz = mix(col.xyz, vec3(2.0), smoothstep(aa, -aa, d1));
  col.w = smoothstep(aa, -aa, -d0);
  return col;
}

vec3 color(vec3 ww, vec3 uu, vec3 vv, vec3 ro, vec2 p) {
  vec2 np = p + 1.0/RESOLUTION.xy;
  float rdd = 1.75;
  vec3 rd = normalize(p.x*uu + p.y*vv + rdd*ww);
  vec3 nrd = normalize(np.x*uu + np.y*vv + rdd*ww);
  float nz = floor(ro.z / u_planeDist);
  vec4 acol = vec4(0.0);
  vec3 aro = ro;
  float apd = 0.0;
  for (int i = 1; i <= 16; i++) {
    if (float(i) > u_furthest) break;
    if (acol.w > 0.95) break;
    float pz = u_planeDist*nz + u_planeDist*float(i);
    float lpd = (pz - aro.z)/rd.z;
    float npd = (pz - aro.z)/nrd.z;
    float cpd = (pz - aro.z)/ww.z;
    vec3 pp = aro + rd*lpd;
    vec3 npp = aro + nrd*npd;
    vec3 cp = aro+ww*cpd;
    apd += lpd;
    vec3 off = offset(pp.z);
    float dz = pp.z-ro.z;
    float fadeIn = smoothstep(u_planeDist*u_furthest, u_planeDist*u_fadeFrom, dz);
    float fadeOut = smoothstep(0.0, u_planeDist*0.1, dz);
    vec4 pcol = plane(ro, rd, pp, npp, apd, cp, off, nz+float(i));
    pcol.w *= fadeOut*fadeIn;
    acol = alphaBlend(pcol, acol);
    aro = pp;
  }
  return acol.xyz*acol.w;
}

void main() {
  vec2 r = RESOLUTION.xy;
  vec2 q = gl_FragCoord.xy/r;
  vec2 pp = -1.0+2.0*q;
  vec2 p = pp;
  p.x *= r.x/r.y;
  float tm = u_planeDist*TIME;
  vec3 ro   = offset(tm);
  vec3 dro  = doffset(tm);
  vec3 ddro = ddoffset(tm);
  vec3 ww = normalize(dro);
  vec3 uu = normalize(cross(vec3(0,1,0)+ddro, ww));
  vec3 vv = cross(ww, uu);
  vec3 col = color(ww, uu, vv, ro, p);
  col = aces_approx(col);
  col = sqrt(col);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const StarryPlanesShaders = forwardRef<HTMLDivElement, StarryPlanesShadersProps>(
  ({ className, speed = 1.0, planeDist = 0.5, furthest = 16.0, fadeFrom = 8.0, ...props }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const gl = canvas.getContext("webgl");
      if (!gl) return;

      const compile = (src: string, type: number) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
        return s;
      };

      const vs = compile(vertexShaderSource, gl.VERTEX_SHADER);
      const fs = compile(fragmentShaderSource, gl.FRAGMENT_SHADER);
      if (!vs || !fs) return;

      const prog = gl.createProgram()!;
      gl.attachShader(prog, vs); gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);

      const verts = new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);

      const posLoc = gl.getAttribLocation(prog, "position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      const uRes = gl.getUniformLocation(prog, "iResolution");
      const uTime = gl.getUniformLocation(prog, "iTime");
      const uSpeed = gl.getUniformLocation(prog, "u_speed");
      const uPlaneDist = gl.getUniformLocation(prog, "u_planeDist");
      const uFurthest = gl.getUniformLocation(prog, "u_furthest");
      const uFadeFrom = gl.getUniformLocation(prog, "u_fadeFrom");

      let rafId: number;
      const t0 = performance.now();

      const render = () => {
        const { width, height } = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const w = Math.floor(width * dpr), h = Math.floor(height * dpr);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
        const t = (performance.now() - t0) / 1000;
        gl.uniform2f(uRes, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.uniform1f(uTime, t);
        gl.uniform1f(uSpeed, speed);
        gl.uniform1f(uPlaneDist, planeDist);
        gl.uniform1f(uFurthest, furthest);
        gl.uniform1f(uFadeFrom, fadeFrom);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        rafId = requestAnimationFrame(render);
      };
      render();

      return () => {
        cancelAnimationFrame(rafId);
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteBuffer(buf);
      };
    }, [speed, planeDist, furthest, fadeFrom]);

    return (
      <div className={cn("w-full h-full", className)} ref={ref} {...props}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
      </div>
    );
  }
);

StarryPlanesShaders.displayName = "StarryPlanesShaders";
export default StarryPlanesShaders;
