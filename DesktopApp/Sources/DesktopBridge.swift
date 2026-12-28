import UIKit
import WebKit

/// Ponte JavaScript <-> Swift (stub para a v1).
///
/// O shell web envia mensagens com:
///     window.webkit.messageHandlers.desktopBridge.postMessage({...})
///
/// Mensagens suportadas na v1 (somente log / navegação local):
/// - `{ "type": "log", "message": "..." }`
/// - `{ "type": "openSite", "url": "https://..." }`
/// - `{ "type": "openFile", "path": "..." }`  -> stub, responde
///   "não implementado" ao shell; a implementação real usará
///   UIDocumentPickerViewController + FileManager (sandbox).
///
/// Nada aqui executa código baixado, contorna paywall, usa API
/// privada ou acessa arquivos de outros apps.
final class DesktopBridge: NSObject, WKScriptMessageHandler {

    weak var viewController: DesktopViewController?

    func userContentController(
        _ userContentController: WKUserContentController,
        didReceive message: WKScriptMessage
    ) {
        guard message.name == "desktopBridge",
              let body = message.body as? [String: Any],
              let type = body["type"] as? String else { return }

        switch type {
        case "log":
            print("[DesktopBridge] \(body["message"] as? String ?? "")")

        case "openSite":
            if let url = body["url"] as? String {
                viewController?.openSiteAsApp(urlString: url)
            }

        case "openFile":
            // Stub: responde ao shell que abrir arquivos ainda não
            // está implementado nesta versão.
            print("[DesktopBridge] openFile ainda não implementado: \(body["path"] as? String ?? "")")

        default:
            print("[DesktopBridge] mensagem desconhecida: \(type)")
        }
    }
}
