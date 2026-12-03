import SwiftUI
import WebKit

/// Master (BoduareLabs) - WKWebView offline. Aggiungi root (index.html/app.js/core) come folder "www" in Xcode.
@main
struct MasterApp: App {
  var body: some Scene { WindowGroup { WebContent() } }
}
struct WebContent: UIViewRepresentable {
  func makeUIView(context: Context) -> WKWebView {
    let w = WKWebView()
    if let u = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") { w.loadFileURL(u, allowingReadAccessTo: u.deletingLastPathComponent()) }
    return w
  }
  func updateUIView(_ v: WKWebView, context: Context) {}
}
