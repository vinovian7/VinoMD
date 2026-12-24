import { createCanvas, loadImage as napiLoadImage, GlobalFonts } from '@napi-rs/canvas'

export class Canvas {
  constructor(width, height) {
    this._canvas = createCanvas(width, height)
  }
  get width() { return this._canvas.width }
  get height() { return this._canvas.height }
  getContext(type, options) { return this._canvas.getContext(type, options) }
  get png() { return this._canvas.toBuffer('image/png') }
  toBuffer(...args) { return this._canvas.toBuffer(...args) }
}

export async function loadImage(input) {
  if (typeof input === 'string' && /^https?:\/\//i.test(input)) {
    const res = await fetch(input)
    if (!res.ok) throw new Error(`Failed to load image: ${res.status}`)
    return napiLoadImage(Buffer.from(await res.arrayBuffer()))
  }
  return napiLoadImage(input)
}

export const FontLibrary = {
  use(name, file) {
    return GlobalFonts.registerFromPath(file, name)
  }
}
