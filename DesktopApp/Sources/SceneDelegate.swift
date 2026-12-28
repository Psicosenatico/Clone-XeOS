import UIKit

/// Decide qual interface cada cena mostra.
///
/// - Cena principal (`.windowApplication`): PhoneViewController
///   (trackpad + teclado + botão para testar o desktop no telefone).
/// - Cena externa (`.windowExternalDisplayNonInteractive`):
///   DesktopViewController em tela cheia, na resolução nativa
///   da tela conectada.
final class SceneDelegate: UIResponder, UIWindowSceneDelegate {

    var window: UIWindow?

    func scene(
        _ scene: UIScene,
        willConnectTo session: UISceneSession,
        options connectionOptions: UIScene.ConnectionOptions
    ) {
        guard let windowScene = scene as? UIWindowScene else { return }

        let window = UIWindow(windowScene: windowScene)

        if session.role == .windowExternalDisplayNonInteractive {
            // Tela externa: o desktop ocupa a tela inteira.
            // A resolução nativa vem de windowScene.screen; o
            // DesktopViewController ajusta o WKWebView a ela.
            window.rootViewController = DesktopViewController()
            // A cena externa é "nonInteractive" no sentido do
            // UIScene: a entrada chega pelo mouse/teclado Bluetooth
            // e pela cena principal (trackpad). Não tentamos
            // interceptar toques diretamente aqui.
        } else {
            window.rootViewController = UINavigationController(
                rootViewController: PhoneViewController()
            )
        }

        self.window = window
        window.makeKeyAndVisible()
    }

    func sceneDidDisconnect(_ scene: UIScene) {
        window = nil
    }
}
