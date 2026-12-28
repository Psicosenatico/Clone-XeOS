import UIKit
import WebKit

/// O desktop em si: um WKWebView em tela cheia carregando o shell
/// local (`Resources/index.html`, protótipo web em português).
///
/// Por que um WKWebView por janela, e não iframes:
/// sites que enviam `X-Frame-Options: DENY` / `frame-ancestors`
/// não carregam dentro de iframe — o mesmo limite que o XeOS
/// documenta. Nesta v1 o shell é uma única página local; as
/// janelas de navegador dentro dela usam iframe e herdam esse
/// limite. A evolução prevista é criar um WKWebView nativo por
/// janela de navegador, via DesktopBridge (ver DesktopBridge.swift).
final class DesktopViewController: UIViewController, WKNavigationDelegate {

    private var webView: WKWebView!
    private let bridge = DesktopBridge()

    // Botão de escape (mesma ideia do XeOS, implementação própria):
    // algumas páginas com iframe de login/pagamento recusam clique
    // vindo da tela externa. O botão abre a página atual no
    // navegador do telefone, onde o toque funciona normalmente.
    private lazy var handOffButton: UIButton = {
        var config = UIButton.Configuration.filledButton()
        config.title = "Abrir no telefone"
        config.image = UIImage(systemName: "iphone")
        config.baseBackgroundColor = .systemBlue
        let button = UIButton(configuration: config)
        button.addTarget(self, action: #selector(handOffToPhone), for: .touchUpInside)
        button.translatesAutoresizingMaskIntoConstraints = false
        button.isHidden = true
        return button
    }()

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black

        let contentController = WKUserContentController()
        contentController.add(bridge, name: "desktopBridge")
        bridge.viewController = self

        let config = WKWebViewConfiguration()
        config.userContentController = contentController
        // WebKit é o único motor permitido no iOS
        // (App Store Review Guideline 2.5.6). Sem JIT, sem motor próprio.
        config.preferences.javaScriptEnabled = true

        webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = self
        webView.translatesAutoresizingMaskIntoConstraints = false
        // User-agent de desktop, para os sites servirem a versão desktop.
        webView.customUserAgent = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            + "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
        view.addSubview(webView)
        view.addSubview(handOffButton)

        NSLayoutConstraint.activate([
            webView.topAnchor.constraint(equalTo: view.topAnchor),
            webView.bottomAnchor.constraint(equalTo: view.bottomAnchor),
            webView.leadingAnchor.constraint(equalTo: view.leadingAnchor),
            webView.trailingAnchor.constraint(equalTo: view.trailingAnchor),

            handOffButton.trailingAnchor.constraint(equalTo: view.safeAreaLayoutGuide.trailingAnchor, constant: -16),
            handOffButton.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -16),
        ])

        loadLocalShell()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        // Resolução nativa da tela externa (ex.: 1920x1080, até 4K60
        // no iPhone 15 Pro via USB-C). O WKWebView já ocupa a view
        // inteira; este log ajuda a depurar modos de tela no Xcode.
        if let screen = view.window?.windowScene?.screen {
            print("[Desktop] tela externa: \(screen.bounds.size) escala \(screen.scale) modos: \(screen.availableModes.count)")
        }
    }

    private func loadLocalShell() {
        guard let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: nil)
            ?? Bundle.main.url(forResource: "index", withExtension: "html") else {
            showLoadError()
            return
        }
        // loadFileURL com acesso de leitura à pasta do recurso,
        // para o shell carregar seus assets locais sem servidor.
        webView.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
    }

    private func showLoadError() {
        let label = UILabel()
        label.text = "Não foi possível carregar o desktop (index.html não encontrado no bundle)."
        label.textColor = .white
        label.numberOfLines = 0
        label.textAlignment = .center
        label.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(label)
        NSLayoutConstraint.activate([
            label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
            label.centerYAnchor.constraint(equalTo: view.centerYAnchor),
            label.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 32),
            label.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -32),
        ])
    }

    /// Chamado pelo bridge quando o shell pede para abrir um site
    /// como app/janela. Na v1, abre dentro do próprio shell;
    /// a v2 deve criar um WKWebView nativo por janela (ver README).
    func openSiteAsApp(urlString: String) {
        print("[Desktop] abrir site como app: \(urlString)")
    }

    @objc private func handOffToPhone() {
        guard let url = webView.url else { return }
        // Abre a URL atual no Safari do telefone. Em produção,
        // isso pode ser um deep link de volta para a cena principal
        // do app, que mostraria a página no layout de telefone.
        UIApplication.shared.open(url)
    }

    // MARK: - WKNavigationDelegate

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        handOffButton.isHidden = false
    }
}
