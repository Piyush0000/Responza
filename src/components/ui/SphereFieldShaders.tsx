"use client";

import React, { forwardRef, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface SphereFieldShadersProps extends React.HTMLAttributes<HTMLDivElement> {
  speed?: number;
  rotationSpeed?: number;
  sphereSize?: number;
  fieldDensity?: number;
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
  uniform float u_rotationSpeed;
  uniform float u_sphereSize;
  uniform float u_fieldDensity;

  // Signed Distance Function for spheres in a repeating field
  float sdf(in vec3 pos) {
      // Create repeating field with spacing based on fieldDensity
      pos = mod(pos, 10.0 * u_fieldDensity);
      return length(pos - vec3(5.0 * u_fieldDensity)) - u_sphereSize;
  }

  void main() {
      vec2 fragCoord = gl_FragCoord.xy;
      vec2 uv = (fragCoord * 2.0 - iResolution.xy) / max(iResolution.x, iResolution.y);

      // Move and rotate camera over time
      vec3 origin = vec3(0.0, 5.0, 0.0) * iTime * u_speed;
      float angle = radians(iTime * 3.0 * u_rotationSpeed);

      // Apply rotation matrix to UV coordinates
      uv *= mat2(cos(angle), -sin(angle), sin(angle), cos(angle));

      // Use spherical projection for ray direction
      vec3 ray_dir = vec3(sin(uv.x), cos(uv.x) * cos(uv.y), sin(uv.y));
      vec3 ray_pos = vec3(origin);

      float ray_length = 0.0;

      // Raymarching loop with constant iterations
      for(int i = 0; i < 7; i++) {
          float dist = sdf(ray_pos);
          ray_length += dist;
          ray_pos += ray_dir * dist;
          // Push rays outward with increasing distance for organic distortion
          ray_dir = normalize(ray_dir + vec3(uv.x, 0.0, uv.y) * dist * 0.3);
      }

      // Create color based on distance field
      vec3 color = vec3(sdf(ray_pos));
      color = cos(color + vec3(6.0, 0.0, 0.5));

      // Apply distance-based fading
      color *= smoothstep(38.0, 20.0, ray_length);

      gl_FragColor = vec4(color, 1.0);
  }
`;

export const SphereFieldShaders = forwardRef<HTMLDivElement, SphereFieldShadersProps>(
  ({ className, speed = 1.0, rotationSpeed = 1.0, sphereSize = 1.0, fieldDensity = 1.0, ...props }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const gl = canvas.getContext("webgl");
      if (!gl) return;

      const compileShader = (source: string, type: number) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.error(gl.getShaderInfoLog(shader));
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vertexShader = compileShader(vertexShaderSource, gl.VERTEX_SHADER);
      const fragmentShader = compileShader(fragmentShaderSource, gl.FRAGMENT_SHADER);
      if (!vertexShader || !fragmentShader) return;

      const program = gl.createProgram();
      if (!program) return;
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);

      // Quad covering the screen
      const vertices = new Float32Array([
        -1.0, -1.0,
         1.0, -1.0,
        -1.0,  1.0,
        -1.0,  1.0,
         1.0, -1.0,
         1.0,  1.0,
      ]);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

      const positionLocation = gl.getAttribLocation(program, "position");
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      const uResolution = gl.getUniformLocation(program, "iResolution");
      const uTime = gl.getUniformLocation(program, "iTime");
      const uSpeed = gl.getUniformLocation(program, "u_speed");
      const uRotSpeed = gl.getUniformLocation(program, "u_rotationSpeed");
      const uSphereSize = gl.getUniformLocation(program, "u_sphereSize");
      const uFieldDensity = gl.getUniformLocation(program, "u_fieldDensity");

      let animationFrameId: number;
      const startTime = performance.now();

      const render = () => {
        const time = (performance.now() - startTime) / 1000;
        
        // Handle resizing
        const { width, height } = canvas.getBoundingClientRect();
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
        }

        gl.uniform2f(uResolution, gl.drawingBufferWidth, gl.drawingBufferHeight);
        gl.uniform1f(uTime, time);
        gl.uniform1f(uSpeed, speed);
        gl.uniform1f(uRotSpeed, rotationSpeed);
        gl.uniform1f(uSphereSize, sphereSize);
        gl.uniform1f(uFieldDensity, fieldDensity);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
        animationFrameId = requestAnimationFrame(render);
      };

      render();

      return () => {
        cancelAnimationFrame(animationFrameId);
        if (gl.getProgramParameter(program, gl.DELETE_STATUS) === false) {
           gl.deleteProgram(program);
        }
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
        gl.deleteBuffer(buffer);
      };
    }, [speed, rotationSpeed, sphereSize, fieldDensity]);

    return (
      <div className={cn("w-full h-full", className)} ref={ref} {...props}>
        <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
      </div>
    );
  }
);

SphereFieldShaders.displayName = "SphereFieldShaders";

export default SphereFieldShaders;
