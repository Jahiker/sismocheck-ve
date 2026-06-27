// jsPDF y html-to-image se cargan de forma diferida (solo al generar el reporte)
// para mantener liviano el bundle inicial — clave en conexiones lentas post-sismo.

const PIXEL_RATIO = 2
const BG = '#0A0A0B'

async function nodeToPng(node: HTMLElement): Promise<{ dataUrl: string; width: number; height: number }> {
  const { toPng } = await import('html-to-image')
  const dataUrl = await toPng(node, {
    pixelRatio: PIXEL_RATIO,
    backgroundColor: BG,
    cacheBust: true,
  })
  return { dataUrl, width: node.offsetWidth, height: node.offsetHeight }
}

function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  return fetch(dataUrl).then((response) => response.blob())
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export type ShareOutcome = 'shared' | 'downloaded'

/** Comparte el reporte como imagen (Web Share API) o lo descarga como fallback. */
export async function shareReportImage(node: HTMLElement, baseName: string): Promise<ShareOutcome> {
  const { dataUrl } = await nodeToPng(node)
  const blob = await dataUrlToBlob(dataUrl)
  const file = new File([blob], `${baseName}.png`, { type: 'image/png' })

  const shareData = { files: [file], title: 'SismoCheck VE', text: 'Evaluación preliminar de daños' }
  if (typeof navigator.canShare === 'function' && navigator.canShare(shareData)) {
    await navigator.share(shareData)
    return 'shared'
  }

  downloadBlob(blob, `${baseName}.png`)
  return 'downloaded'
}

/** Genera y descarga el reporte en PDF (imagen embebida a página del mismo tamaño). */
export async function downloadReportPdf(node: HTMLElement, baseName: string): Promise<void> {
  const { jsPDF } = await import('jspdf')
  const { dataUrl, width, height } = await nodeToPng(node)
  const pdf = new jsPDF({
    orientation: height >= width ? 'portrait' : 'landscape',
    unit: 'px',
    format: [width, height],
  })
  pdf.addImage(dataUrl, 'PNG', 0, 0, width, height)
  pdf.save(`${baseName}.pdf`)
}
