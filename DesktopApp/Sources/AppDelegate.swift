import UIKit

/// Ponto de entrada do app.
///
/// Arquitetura (clean-room, sem código do XeOS):
/// - UIKit + cenas (scene-based), iOS 17.6+
/// - A cena principal (telefone) mostra o trackpad/teclado.
/// - A cena de tela externa mostra o desktop (WKWebView local).
/// - Nenhuma API privada, nenhum JIT, somente WebKit (WKWebView).
@main
class AppDelegate: UIResponder, UIApplicationDelegate {

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        true
    }

    func application(
        _ application: UIApplication,
        configurationForConnecting connectingSceneSession: UISceneSession,
        options: UIScene.ConnectionOptions
    ) -> UISceneConfiguration {
        // iOS 17.6–25: o sistema entrega a cena externa quando um
        // monitor/TV é ligado, desde que o Info.plist declare a
        // configuração "External Display" com o papel
        // windowExternalDisplayNonInteractive.
        //
        // iOS 26/27: a Apple passou a exigir o registro do acessório
        // de tela externa para receber essa cena. No SDK do Xcode 26,
        // isso é feito na UISceneConfiguration devolvida aqui, com:
        //     configuration.sceneAccessory = .externalNonInteractive
        // (UISceneAccessory.externalNonInteractive).
        // Essa linha foi deixada documentada — e não compilada aqui —
        // porque o nome exato da propriedade varia conforme o SDK e
        // este projeto precisa continuar compilando no SDK atual.
        // Ao abrir no Xcode 26+, descomente/adapte essa atribuição
        // dentro de `if #available(iOS 26.0, *) { ... }`.
        // Documentação:
        // https://developer.apple.com/documentation/uikit/presenting-content-on-a-connected-display
        if connectingSceneSession.role == .windowExternalDisplayNonInteractive {
            return UISceneConfiguration(
                name: "External Display",
                sessionRole: connectingSceneSession.role
            )
        }

        return UISceneConfiguration(
            name: "Default Configuration",
            sessionRole: connectingSceneSession.role
        )
    }

    func application(
        _ application: UIApplication,
        didDiscardSceneSessions sceneSessions: Set<UISceneSession>
    ) {
        // Nada a limpar: o desktop é recriado ao reconectar a tela.
    }
}
