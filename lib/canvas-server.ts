// Server-side canvas implementation
// For Vercel deployment, we use a pure JS implementation

interface Canvas {
  width: number
  height: number
  getContext(type: string): CanvasRenderingContext2D
  toBuffer(type: string): Buffer
}

interface CanvasRenderingContext2D {
  fillStyle: string | CanvasGradient
  strokeStyle: string
  font: string
  textAlign: string
  textBaseline: string
  fillRect(x: number, y: number, width: number, height: number): void
  fillText(text: string, x: number, y: number): void
  measureText(text: string): { width: number }
  createLinearGradient(x0: number, y0: number, x1: number, y1: number): CanvasGradient
}

interface CanvasGradient {
  addColorStop(offset: number, color: string): void
}

class ServerCanvasGradient implements CanvasGradient {
  stops: Array<{ offset: number; color: string }> = []

  addColorStop(offset: number, color: string): void {
    this.stops.push({ offset, color })
  }
}

class ServerCanvasContext implements CanvasRenderingContext2D {
  fillStyle: string | CanvasGradient = '#000000'
  strokeStyle: string = '#000000'
  font: string = '10px sans-serif'
  textAlign: string = 'start'
  textBaseline: string = 'alphabetic'

  private canvas: ServerCanvas

  constructor(canvas: ServerCanvas) {
    this.canvas = canvas
  }

  fillRect(x: number, y: number, width: number, height: number): void {
    // Placeholder - in production would draw to canvas
  }

  fillText(text: string, x: number, y: number): void {
    // Placeholder - in production would draw text
  }

  measureText(text: string): { width: number } {
    // Rough estimation
    const fontSize = parseInt(this.font) || 10
    return { width: text.length * fontSize * 0.6 }
  }

  createLinearGradient(x0: number, y0: number, x1: number, y1: number): CanvasGradient {
    return new ServerCanvasGradient()
  }
}

class ServerCanvas implements Canvas {
  width: number
  height: number
  private ctx: ServerCanvasContext

  constructor(width: number, height: number) {
    this.width = width
    this.height = height
    this.ctx = new ServerCanvasContext(this)
  }

  getContext(type: string): CanvasRenderingContext2D {
    return this.ctx
  }

  toBuffer(type: string): Buffer {
    // Create a minimal PNG buffer
    // In production, this would render the actual canvas content
    return createPlaceholderImage(this.width, this.height)
  }
}

function createPlaceholderImage(width: number, height: number): Buffer {
  // Create a simple placeholder image buffer
  // This is a minimal valid image file
  const data = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
    0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52, // IHDR chunk
    0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, // 1x1 dimensions
    0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, 0xC4,
    0x89, 0x00, 0x00, 0x00, 0x0A, 0x49, 0x44, 0x41,
    0x54, 0x78, 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00,
    0x05, 0x00, 0x01, 0x0D, 0x0A, 0x2D, 0xB4, 0x00,
    0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE,
    0x42, 0x60, 0x82
  ])
  return data
}

export function createCanvas(width: number, height: number): Canvas {
  return new ServerCanvas(width, height)
}
