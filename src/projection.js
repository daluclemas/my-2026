import * as T from "three";

// The image is sampled on a staggered grid. Each luminous sample occupies a
// different depth, so contours separate as the visitor walks past the emitter.
export function projectImage(texture, crop, phase) {
  const columns = 240,
    rows = 320,
    positions = new Float32Array(columns * rows * 3),
    uv = new Float32Array(columns * rows * 2);
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < columns; x++) {
      const i = y * columns + x;
      const noise = (Math.imul(i + 7, 2654435761) >>> 0) / 4294967296;
      const u = (x + 0.5 * (y % 2) + 0.66 * (noise - 0.5)) / columns,
        v = (y + 0.5 * Math.sin(i * 27.32)) / rows;
      positions[i * 3] = (u - 0.5) * 3.45;
      positions[i * 3 + 1] = (v - 0.5) * 4.48;
      uv.set([u, v], i * 2);
    }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new T.BufferAttribute(uv, 2));
  const material = new T.ShaderMaterial({
    uniforms: {
      picture: { value: texture },
      crop: { value: crop },
      scale: { value: 650 },
      clock: { value: phase },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      uniform sampler2D picture; uniform vec2 crop; uniform float scale,clock;
      varying vec3 tint; varying float intensity;
      void main(){
        vec2 sampleUV=(uv-.5)*crop+.5;
        vec3 rgb=texture2D(picture,sampleUV).rgb;
        float l=dot(rgb,vec3(.299,.587,.114));
        float fine=length(rgb-texture2D(picture,sampleUV+vec2(.003,.004)).rgb);
        vec2 q=uv*2.-1.;
        float silhouette=1.-smoothstep(.70,1.02,length(q*vec2(.90,.95))+.06*sin(uv.y*24.)+.045*sin(uv.x*33.));
        vec3 p=position;
        p.z=(l-.42)*.54+.42*(1.-dot(q,q))+.14*sin(uv.x*6.);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(scale*.028/max(.1,-eye.z),1.24,9.);
        tint=mix(vec3(.12,.58,.67),vec3(.83,1.,.96),l)*.61+rgb*.39;
        intensity=silhouette*(.055+.76*pow(l,1.45)+.50*fine)*(.94+.06*sin(uv.y*150.+clock));
      }`,
    fragmentShader: `varying vec3 tint;varying float intensity;void main(){vec2 p=gl_PointCoord*2.-1.;float glow=exp(-2.8*dot(p,p));gl_FragColor=vec4(tint,intensity*glow);}`,
  });
  return new T.Points(geometry, material);
}
