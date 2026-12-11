// Adapted from React Bits DitherVeil by David Haz. See REACT-BITS-LICENSE.txt.
import { useEffect, useRef, useState } from 'react'
import { Mesh, Program, Renderer, RenderTarget, Texture, Triangle } from 'ogl'
import './DitherVeil.css'

const floyd = [[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]]
const linger = 0.52

function diffuse(pixels, cols, rows) {
  const values = new Float32Array(cols * rows)
  const out = new Uint8Array(pixels.length)
  for (let i = 0; i < values.length; i++) {
    const offset = i * 4
    const luma = (0.2126 * pixels[offset] + 0.7152 * pixels[offset + 1] + 0.0722 * pixels[offset + 2]) / 255
    values[i] = Math.min(1, luma * 1.2)
    out[offset + 3] = pixels[offset + 3]
  }

  for (let y = 0; y < rows; y++) {
    const direction = y & 1 ? -1 : 1
    for (let i = 0; i < cols; i++) {
      const x = direction > 0 ? i : cols - 1 - i
      const index = y * cols + x
      const offset = index * 4
      const alpha = out[offset + 3] / 255
      if (!alpha) continue
      const tone = values[index] >= 0.5 ? 1 : 0
      out[offset] = out[offset + 1] = out[offset + 2] = tone * 255
      const error = (values[index] - tone) * alpha

      for (const [dx, dy, weight] of floyd) {
        const nx = x + dx * direction
        const ny = y + dy
        if (nx < 0 || nx >= cols || ny >= rows) continue
        const neighbor = ny * cols + nx
        values[neighbor] += error * weight * (out[neighbor * 4 + 3] / 255)
      }
    }
  }
  return out
}

const vertex = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const maskFragment = `#version 300 es
precision highp float;
uniform sampler2D tPrevious;
uniform vec2 uSize;
uniform vec2 uFrom;
uniform vec2 uTo;
uniform float uRadius;
uniform float uStrength;
uniform float uFade;
in vec2 vUv;
out vec4 fragColor;

float strokeDistance(vec2 p, vec2 a, vec2 b) {
  vec2 ab = b - a;
  float h = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0);
  return length(p - a - ab * h);
}

void main() {
  vec2 point = vec2(vUv.x, 1.0 - vUv.y) * uSize;
  float trail = max(texture(tPrevious, vUv).r - uFade, 0.0);
  float distanceToStroke = strokeDistance(point, uFrom, uTo);
  float brush = 1.0 - smoothstep(uRadius * 0.76, uRadius, distanceToStroke);
  fragColor = vec4(max(trail, brush * uStrength), 0.0, 0.0, 1.0);
}
`

const viewFragment = `#version 300 es
precision highp float;
uniform sampler2D tImage;
uniform sampler2D tDiffused;
uniform sampler2D tMask;
uniform float uReveal;
uniform float uStitchY;
uniform vec3 uAuthColors[4];
in vec2 vUv;
out vec4 fragColor;

void main() {
  vec4 photo = texture(tImage, vUv);
  vec4 ink = texture(tDiffused, vec2(vUv.x, 1.0 - vUv.y));
  // Use the full-resolution silhouette even where the low-res cell is empty.
  float tone = ink.a > 0.0 ? ink.r : step(photo.a * 0.5, dot(photo.rgb, vec3(0.2126, 0.7152, 0.0722)));
  float reveal = max(texture(tMask, vUv).r, uReveal);
  // Place four short diagonal stitches along the inner fabric edge.
  vec2 stitch = vec2(vUv.x - 0.6, 1.0 - vUv.y - uStitchY);
  stitch.y += stitch.x * 0.62;
  float index = floor(stitch.x / 0.012 + 2.0);
  float crosswise = abs((fract(stitch.x / 0.012 + 2.0) - 0.5) * 0.012 + stitch.y * 0.26);
  float acrossAA = max(fwidth(crosswise), 0.001);
  float along = abs(stitch.y);
  float alongAA = max(fwidth(along), 0.001);
  float thread = (1.0 - smoothstep(0.001, 0.001 + acrossAA, crosswise))
    * (1.0 - smoothstep(0.008, 0.008 + alongAA, along));
  if (index >= 0.0 && index < 4.0) {
    float textureLight = dot(photo.rgb, vec3(0.2126, 0.7152, 0.0722));
    vec3 dye = uAuthColors[int(index)] * min(photo.a, photo.a * 0.55 + textureLight * 0.65);
    photo.rgb = mix(photo.rgb, dye, thread * 0.7);
  }
  // Photo RGB is premultiplied on upload, so interpolated edges keep their color.
  fragColor = vec4(mix(vec3(tone * photo.a), photo.rgb, reveal), photo.a);
}
`

export default function DitherVeil({ src, width, height, label, stitchY = -1 }) {
  const buttonRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const button = buttonRef.current
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false })
    const sampler = document.createElement('canvas')
    const context = sampler.getContext('2d', { willReadFrequently: true })
    if (!gl || !context) return

    const renderer = new Renderer({
      canvas, webgl: 2, alpha: true, premultipliedAlpha: true,
      antialias: false, dpr: Math.min(window.devicePixelRatio || 1, 2),
    })
    const geometry = new Triangle(gl)
    const image = new Image()
    const photo = new Texture(gl, { image, premultiplyAlpha: true, generateMipmaps: false, minFilter: gl.LINEAR })
    const ink = new Texture(gl, {
      flipY: false, generateMipmaps: false, minFilter: gl.NEAREST, magFilter: gl.NEAREST,
    })
    const mask = {
      tPrevious: { value: null }, uSize: { value: [1, 1] },
      uFrom: { value: [0, 0] }, uTo: { value: [0, 0] },
      uRadius: { value: 1 }, uStrength: { value: 0 }, uFade: { value: 1 },
    }
    const css = getComputedStyle(button)
    const authColors = ['blue', 'green', 'yellow', 'red'].flatMap((color) => {
      const hex = css.getPropertyValue(`--ticket-auth-${color}`).trim().slice(1)
      return [0, 2, 4].map((offset) => (Number.parseInt(hex.slice(offset, offset + 2), 16) || 0) / 255)
    })
    const view = {
      tImage: { value: photo }, tDiffused: { value: ink },
      tMask: { value: null }, uReveal: { value: 0 },
      uStitchY: { value: stitchY },
      uAuthColors: { value: authColors },
    }
    const options = { vertex, depthTest: false, depthWrite: false }
    const maskProgram = new Program(gl, { ...options, fragment: maskFragment, uniforms: mask })
    const viewProgram = new Program(gl, { ...options, fragment: viewFragment, uniforms: view })
    const maskMesh = new Mesh(gl, { geometry, program: maskProgram })
    const viewMesh = new Mesh(gl, { geometry, program: viewProgram })
    const compiled = [maskProgram, viewProgram].every(({ program }) => gl.getProgramParameter(program, gl.LINK_STATUS))
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let targets = []
    let size = [0, 0]
    let pointer = null
    let previous = null
    let touchId = null
    let touchRelease = 0
    let frameId = 0
    let lastFrame = 0
    let lastStroke = -Infinity
    let visible = !window.IntersectionObserver
    let loaded = false
    let lost = false
    let initialized = false
    let reset = true

    function disposeTargets() {
      for (const target of targets) {
        gl.deleteFramebuffer(target.buffer)
        gl.deleteTexture(target.texture.texture)
      }
    }

    function resize(nextSize) {
      size = nextSize
      const [w, h] = size
      renderer.setSize(w, h)
      sampler.width = Math.ceil(w / 2)
      sampler.height = Math.ceil(h / 2)
      context.drawImage(image, 0, 0, sampler.width, sampler.height)
      const pixels = context.getImageData(0, 0, sampler.width, sampler.height).data
      ink.image = diffuse(pixels, sampler.width, sampler.height)
      ink.width = sampler.width
      ink.height = sampler.height
      ink.needsUpdate = true

      disposeTargets()
      targets = Array.from({ length: 2 }, () => new RenderTarget(gl, {
        width: Math.max(2, Math.ceil(w / 2)),
        height: Math.max(2, Math.ceil(h / 2)),
        depth: false,
      }))
      mask.uSize.value = size
      mask.uRadius.value = Math.max(14, Math.min(w * 0.14, h * 0.37))
      previous = null
      reset = true
    }

    function wake() {
      if (visible && loaded && !lost && !frameId) frameId = requestAnimationFrame(draw)
    }

    function draw(now) {
      frameId = 0
      const w = button.clientWidth
      const h = button.clientHeight
      if (!w || !h) return
      if (w !== size[0] || h !== size[1]) resize([w, h])

      let point = null
      if (pointer) {
        const rect = button.getBoundingClientRect()
        const x = (pointer.x - rect.left) / rect.width
        const y = (pointer.y - rect.top) / rect.height
        if (x >= 0 && x <= 1 && y >= 0 && y <= 1) point = [x * w, y * h]
      }
      const dt = Math.max(0, (now - lastFrame) / 1000)
      lastFrame = now
      if (point) lastStroke = now
      mask.tPrevious.value = targets[0].texture
      mask.uFrom.value = (motion.matches ? point : previous ?? point) ?? [0, 0]
      mask.uTo.value = point ?? [0, 0]
      mask.uStrength.value = point ? 1 : 0
      mask.uFade.value = reset || motion.matches ? 1 : Math.max(dt / linger, 1 / 255)
      renderer.render({ scene: maskMesh, target: targets[1] })
      targets.reverse()
      reset = false
      previous = point
      view.tMask.value = targets[0].texture
      renderer.render({ scene: viewMesh })
      if (!initialized) {
        initialized = true
        setReady(true)
      }
      if (!motion.matches && (pointer || now - lastStroke < linger * 1000 + 40)) wake()
    }

    function onPointer(event) {
      if (event.pointerType === 'touch' && touchId !== event.pointerId) return
      pointer = { x: event.clientX, y: event.clientY }
      wake()
    }

    function onDown(event) {
      if (event.pointerType !== 'touch') return
      clearTimeout(touchRelease)
      touchId = event.pointerId
      button.setPointerCapture(event.pointerId)
      onPointer(event)
    }

    function clearPointer() {
      clearTimeout(touchRelease)
      pointer = null
      previous = null
      touchId = null
      wake()
    }

    function onUp(event) {
      if (event.pointerId !== touchId) return
      touchId = null
      // Keep even a quick tap visible before the trail fades.
      touchRelease = window.setTimeout(clearPointer, 240)
      wake()
    }

    function onLeave(event) {
      if (event.pointerType !== 'touch') clearPointer()
    }

    function onClick(event) {
      // A native keyboard or assistive-technology click toggles a full reveal.
      if (event.detail !== 0) return
      view.uReveal.value = view.uReveal.value ? 0 : 1
      setRevealed(Boolean(view.uReveal.value))
      wake()
    }

    function onLost(event) {
      event.preventDefault()
      lost = true
      cancelAnimationFrame(frameId)
      setReady(false)
      setRevealed(false)
    }

    let intersection
    let resizeObserver
    if (compiled) {
      canvas.setAttribute('aria-hidden', 'true')
      button.append(canvas)
      image.onload = () => {
        photo.needsUpdate = true
        loaded = true
        wake()
      }
      image.src = src
      resizeObserver = window.ResizeObserver ? new ResizeObserver(wake) : null
      resizeObserver?.observe(button)
      if (window.IntersectionObserver) {
        intersection = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          button.toggleAttribute('data-offscreen', !visible)
          if (visible) {
            wake()
          } else {
            cancelAnimationFrame(frameId)
            frameId = 0
            reset = true
            clearPointer()
          }
        })
        intersection.observe(button)
      }
      button.addEventListener('pointerenter', onPointer)
      button.addEventListener('pointermove', onPointer)
      button.addEventListener('pointerdown', onDown)
      button.addEventListener('pointerleave', onLeave)
      button.addEventListener('pointerup', onUp)
      button.addEventListener('pointercancel', clearPointer)
      button.addEventListener('click', onClick)
      canvas.addEventListener('webglcontextlost', onLost)
      motion.addEventListener('change', wake)
    }

    return () => {
      cancelAnimationFrame(frameId)
      clearTimeout(touchRelease)
      intersection?.disconnect()
      resizeObserver?.disconnect()
      image.onload = null
      button.removeEventListener('pointerenter', onPointer)
      button.removeEventListener('pointermove', onPointer)
      button.removeEventListener('pointerdown', onDown)
      button.removeEventListener('pointerleave', onLeave)
      button.removeEventListener('pointerup', onUp)
      button.removeEventListener('pointercancel', clearPointer)
      button.removeEventListener('click', onClick)
      canvas.removeEventListener('webglcontextlost', onLost)
      motion.removeEventListener('change', wake)
      disposeTargets()
      gl.deleteTexture(photo.texture)
      gl.deleteTexture(ink.texture)
      geometry.remove()
      maskProgram.remove()
      viewProgram.remove()
      canvas.remove()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [src, stitchY])

  return (
    <button ref={buttonRef} type="button" className="dither-veil" disabled={!ready}
      data-ready={ready} aria-label={`Original colors for ${label} wristband`} aria-pressed={revealed}>
      <img src={src} width={width} height={height} alt="" decoding="async" />
    </button>
  )
}
