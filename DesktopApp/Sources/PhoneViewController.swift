import UIKit

/// Cena principal, no telefone.
///
/// Quando o iPhone está ligado à TV, o telefone vira o controle:
/// trackpad + teclado. Sem TV ligada, a tela mostra as instruções
/// e um botão para testar o desktop direto no telefone.
final class PhoneViewController: UIViewController {

    private let trackpadView = TrackpadView()
    private var cursorPosition = CGPoint(x: 0.5, y: 0.5)

    override func viewDidLoad() {
        super.viewDidLoad()
        title = "Desktop para iPhone"
        view.backgroundColor = .systemBackground

        let titleLabel = UILabel()
        titleLabel.text = "Seu iPhone virou o controle do desktop"
        titleLabel.font = .preferredFont(forTextStyle: .title2)
        titleLabel.numberOfLines = 0
        titleLabel.textAlignment = .center

        let instructionsLabel = UILabel()
        instructionsLabel.text = """
        1. Ligue o iPhone à TV/monitor com cabo USB-C → HDMI
           (iPhone 15 ou posterior) ou por AirPlay.
        2. O desktop aparece na TV em tela cheia.
        3. Arraste aqui para mover o cursor. Use um mouse e
           teclado Bluetooth para a experiência completa.
        4. Sem TV? Toque em "Testar no telefone" abaixo.
        """
        instructionsLabel.font = .preferredFont(forTextStyle: .body)
        instructionsLabel.numberOfLines = 0

        let testButton = UIButton(type: .system)
        testButton.setTitle("Testar o desktop neste telefone", for: .normal)
        testButton.titleLabel?.font = .preferredFont(forTextStyle: .headline)
        testButton.addTarget(self, action: #selector(openDesktopOnPhone), for: .touchUpInside)

        let keyboardButton = UIButton(type: .system)
        keyboardButton.setTitle("Mostrar teclado", for: .normal)
        keyboardButton.addTarget(self, action: #selector(showKeyboard), for: .touchUpInside)

        // Campo invisível só para invocar o teclado do sistema.
        let hiddenField = UITextField(frame: .zero)
        hiddenField.isHidden = true
        view.addSubview(hiddenField)
        self.hiddenField = hiddenField

        trackpadView.translatesAutoresizingMaskIntoConstraints = false
        trackpadView.onPan = { [weak self] delta in
            self?.moveCursor(by: delta)
        }
        trackpadView.onTap = { [weak self] in
            self?.tapCursor()
        }

        let stack = UIStackView(arrangedSubviews: [
            titleLabel, instructionsLabel, trackpadView, testButton, keyboardButton,
        ])
        stack.axis = .vertical
        stack.spacing = 20
        stack.translatesAutoresizingMaskIntoConstraints = false
        view.addSubview(stack)

        NSLayoutConstraint.activate([
            stack.topAnchor.constraint(equalTo: view.safeAreaLayoutGuide.topAnchor, constant: 24),
            stack.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 24),
            stack.trailingAnchor.constraint(equalTo: view.trailingAnchor, constant: -24),
            trackpadView.heightAnchor.constraint(equalToConstant: 260),
        ])
    }

    private var hiddenField: UITextField?

    @objc private func openDesktopOnPhone() {
        // Teste sem TV: o mesmo DesktopViewController, em tela cheia.
        let desktop = DesktopViewController()
        desktop.modalPresentationStyle = .fullScreen
        present(desktop, animated: true)
    }

    @objc private func showKeyboard() {
        hiddenField?.becomeFirstResponder()
    }

    private func moveCursor(by delta: CGPoint) {
        cursorPosition.x = min(1, max(0, cursorPosition.x + delta.x / 400))
        cursorPosition.y = min(1, max(0, cursorPosition.y + delta.y / 400))
        trackpadView.cursorPosition = cursorPosition
        // v2: enviar a posição ao desktop via DesktopBridge /
        // NotificationCenter, para mover o cursor na tela externa.
        print("[Trackpad] cursor: \(cursorPosition)")
    }

    private func tapCursor() {
        print("[Trackpad] clique")
        // v2: enviar o clique ao desktop via bridge.
    }
}

/// Área de trackpad: arrastar move o cursor virtual, tocar clica.
/// Desenha um ponto indicando a posição do cursor (0...1 em cada eixo).
final class TrackpadView: UIView {

    var onPan: ((CGPoint) -> Void)?
    var onTap: (() -> Void)?
    var cursorPosition = CGPoint(x: 0.5, y: 0.5) {
        didSet { setNeedsDisplay() }
    }

    private let cursorDot = UIView()

    override init(frame: CGRect) {
        super.init(frame: frame)
        backgroundColor = .secondarySystemBackground
        layer.cornerRadius = 16
        clipsToBounds = true

        cursorDot.backgroundColor = .systemBlue
        cursorDot.layer.cornerRadius = 8
        cursorDot.translatesAutoresizingMaskIntoConstraints = false
        addSubview(cursorDot)
        NSLayoutConstraint.activate([
            cursorDot.widthAnchor.constraint(equalToConstant: 16),
            cursorDot.heightAnchor.constraint(equalToConstant: 16),
        ])
        updateCursorDot()

        let pan = UIPanGestureRecognizer(target: self, action: #selector(handlePan(_:)))
        addGestureRecognizer(pan)
        let tap = UITapGestureRecognizer(target: self, action: #selector(handleTap))
        addGestureRecognizer(tap)
    }

    required init?(coder: NSCoder) { fatalError("init(coder:) não suportado") }

    override func layoutSubviews() {
        super.layoutSubviews()
        updateCursorDot()
    }

    private func updateCursorDot() {
        cursorDot.center = CGPoint(
            x: cursorPosition.x * bounds.width,
            y: cursorPosition.y * bounds.height
        )
    }

    @objc private func handlePan(_ gesture: UIPanGestureRecognizer) {
        let translation = gesture.translation(in: self)
        gesture.setTranslation(.zero, in: self)
        onPan?(translation)
    }

    @objc private func handleTap() {
        onTap?()
    }
}
