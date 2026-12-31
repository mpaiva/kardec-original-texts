// Read the pages of a PDF scan with the text recognition built into macOS.
//
// Build:  swiftc -O scripts/ocr_page_image.swift -o work/ocr
// Run:    work/ocr <scan.pdf> <output folder> <first page> <last page>
//
// Writes one JSON file per page: {"page": n, "lines": [{"t": text, "x", "y", "w", "h"}]}
// The result is a reading aid. It has errors and must be checked on the page.
import AppKit
import Foundation
import PDFKit
import Vision

let args = CommandLine.arguments
guard args.count == 5, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])),
      let first = Int(args[3]), let last = Int(args[4]), first >= 1, first <= min(last, doc.pageCount) else {
  print("usage: ocr <scan.pdf> <output folder> <first page> <last page>")
  exit(2)
}

func render(_ page: PDFPage, width: CGFloat) -> CGImage {
  let box = page.bounds(for: .mediaBox)
  let scale = width / box.width
  let size = CGRect(x: 0, y: 0, width: width, height: box.height * scale)
  let context = CGContext(
    data: nil, width: Int(size.width), height: Int(size.height), bitsPerComponent: 8, bytesPerRow: 0,
    space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  context.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
  context.fill(size)
  context.scaleBy(x: scale, y: scale)
  context.translateBy(x: -box.minX, y: -box.minY)
  page.draw(with: .mediaBox, to: context)
  return context.makeImage()!
}

for number in first...min(last, doc.pageCount) {
  autoreleasepool {
    let request = VNRecognizeTextRequest()
    request.recognitionLevel = .accurate
    request.recognitionLanguages = ["fr-FR"]
    request.usesLanguageCorrection = false  // correction hides old spellings
    try! VNImageRequestHandler(cgImage: render(doc.page(at: number - 1)!, width: 1800)).perform([request])
    let lines = (request.results ?? []).map { r -> [String: Any] in
      let b = r.boundingBox
      return ["t": r.topCandidates(1)[0].string, "x": b.minX, "y": 1 - b.maxY, "w": b.width, "h": b.height]
    }
    let data = try! JSONSerialization.data(withJSONObject: ["page": number, "lines": lines])
    try! data.write(to: URL(fileURLWithPath: "\(args[2])/\(number).json"))
  }
}
