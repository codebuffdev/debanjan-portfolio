// Only loaded for PDFs that have no pre-rendered pages (see scripts/optimize-media.mjs).
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
export const openPdf = (url) => pdfjs.getDocument({ url });
