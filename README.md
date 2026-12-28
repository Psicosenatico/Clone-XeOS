# Desktop para iPhone

Protótipo **clean-room** (código original) de um modo desktop para iPhone na TV ou monitor — inspirado na *ideia* do XeOS, sem copiar código, assets, nome ou marca dele.

O iPhone vira um computador de mesa: o desktop aparece em tela cheia na TV, e o telefone vira trackpad/teclado. Mouse e teclado Bluetooth completam a experiência.

> **O que este app NÃO é:** não é o XeOS, não emula o macOS, não roda apps de iPhone ou de Mac dentro das janelas e não desbloqueia nenhum recurso pago de outro app.

## Como funciona

- **App UIKit, baseado em cenas, iOS 17.6+, Swift.**
- **Cena principal (telefone):** `PhoneViewController` — trackpad (arrastar move o cursor, tocar clica), botão de teclado e botão *"Testar o desktop neste telefone"* para usar sem TV.
- **Cena de tela externa:** quando um monitor/TV é conectado, o iOS entrega uma cena com o papel `windowExternalDisplayNonInteractive`. O `SceneDelegate` cria um `UIWindow` nela e mostra o `DesktopViewController` em tela cheia, na resolução nativa da tela.
- **Desktop:** um `WKWebView` em tela cheia carregando o shell local `DesktopApp/Resources/index.html` (protótipo web em português: janelas, dock, barra de menus, Arquivos, Navegador, Notas, Calculadora, Calendário, Fotos, Música, Terminal e Ajustes). O shell é carregado com `loadFileURL`, sem servidor.
- **Ponte JS ↔ Swift:** `DesktopBridge` (`WKScriptMessageHandler`, nome `desktopBridge`) — por enquanto só `log` e `openSite`; `openFile` é um stub. A evolução é criar **um WKWebView nativo por janela de navegador**, em vez de iframes dentro do shell.
- **Botão de escape:** *"Abrir no telefone"* — algumas páginas com iframe de login/pagamento recusam clique vindo da tela externa (limite do WebKit, o mesmo que o XeOS documenta). O botão abre a página atual no navegador do telefone.
- **Conformidade:** nenhuma API privada, nenhum JIT, somente WebKit (`WKWebView`, App Store Review Guideline 2.5.6). Nada de código executável baixado.

### Arquivos principais

| Arquivo | Papel |
|---|---|
| `DesktopApp/Sources/AppDelegate.swift` | Entrada `@main`; escolhe a configuração de cena (principal ou externa) |
| `DesktopApp/Sources/SceneDelegate.swift` | Cria a janela da cena principal ou da tela externa |
| `DesktopApp/Sources/DesktopViewController.swift` | WKWebView em tela cheia + user-agent de desktop + botão de escape |
| `DesktopApp/Sources/PhoneViewController.swift` | Trackpad/teclado no telefone + teste sem TV |
| `DesktopApp/Sources/DesktopBridge.swift` | Ponte JS ↔ Swift (stub) |
| `DesktopApp/Resources/index.html` | Shell do desktop (protótipo web, 7,6 MB) |
| `DesktopApp/Info.plist` | Manifesto de cenas, incluindo a cena de tela externa |
| `DesktopApp.xcodeproj/project.pbxproj` | Projeto Xcode |

## Criar o repositório no GitHub (você precisa fazer isso)

Eu **não** criei o repositório — só deixei o projeto pronto para enviar. No GitHub, crie um repositório novo e vazio (por exemplo, `iphone-desktop-app`) e depois, na pasta do projeto:

```bash
cd iphone-desktop-app
git init
git add .
git commit -m "Protótipo v0.1: desktop para iPhone na TV (WKWebView + tela externa)"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/iphone-desktop-app.git
git push -u origin main
```

A cada `git push` para a `main`, o GitHub Actions gera um IPA novo (ver abaixo).

> **Bundle ID:** o projeto usa `com.dione.desktop` como placeholder. Troque pelo seu próprio bundle ID no Xcode (`Target → Signing & Capabilities → Bundle Identifier`) antes de assinar/instalar com a sua conta Apple. Não use o bundle ID de outra pessoa.

## Baixar o IPA (gerado automaticamente)

1. Faça push para a branch `main`.
2. No GitHub, vá em **Actions → Build IPA (unsigned) →** o run mais recente.
3. Baixe o artefato **`DesktopApp-unsigned.ipa`** (seção *Artifacts*, no fim da página do run).
4. Cada push gera um IPA novo — é só baixar a versão mais recente.

O workflow (`.github/workflows/build-ipa.yml`) roda em `macos-latest`, faz `xcodebuild archive` com `CODE_SIGNING_ALLOWED=NO` (sem assinatura), empacota o `.app` numa pasta `Payload` e compacta como `.ipa`.

## Instalar o IPA não assinado no iPhone

O IPA do Actions **não é assinado** — o iPhone não instala IPA sem assinatura. Para testar, você precisa assinar com a sua conta Apple (sideloading):

### Opção A — AltStore (recomendado, grátis)

1. Instale o [AltStore](https://altstore.io/) no computador e no iPhone.
2. No AltStore do iPhone, toque em **+** e escolha o arquivo `DesktopApp-unsigned.ipa`.
3. Entre com seu ID Apple quando pedir. O AltStore assina o app com o seu certificado pessoal.
4. Pronto: o app aparece na tela inicial.

### Opção B — Sideloadly

1. Instale o [Sideloadly](https://sideloadly.io/) no computador.
2. Conecte o iPhone, arraste o `.ipa` para o Sideloadly e entre com seu ID Apple.
3. O app é instalado no iPhone.

### Limite da conta gratuita: 7 dias

Com um **ID Apple gratuito**, o certificado de sideloading dura **7 dias**. Depois disso o app para de abrir e você precisa **reassinar/reinstalar** (no AltStore, basta tocar em *Refresh*; no Sideloadly, instalar de novo). É um limite da Apple, não do app.

Com uma **conta Apple Developer paga (US$ 99/ano)**, dá para assinar por 1 ano e, futuramente, distribuir pela App Store / TestFlight — aí o workflow precisaria de certificados e provisioning profile (não incluídos aqui de propósito: segredos nunca vão para o repositório).

## Usar na TV

1. **Com cabo (recomendado):** iPhone 15 ou posterior → cabo/adaptador **USB-C → HDMI** → TV/monitor. O desktop aparece em tela cheia, até 4K a 60 Hz.
2. **Sem fio:** **AirPlay** para uma Apple TV ou TV compatível com AirPlay.
3. Conecte **mouse e teclado Bluetooth** em *Ajustes → Bluetooth* para usar como um desktop de verdade. Sem eles, use o telefone como trackpad.
4. iPhones **16e, 17e e Air não têm saída de vídeo** — nesses modelos só funciona o modo de teste no próprio telefone. iPhones com Lightning (14 e anteriores) precisam do adaptador Lightning → HDMI da Apple (até 1080p).

## Limites atuais (honestos)

- **No navegador, a TV recebe o desktop espelhado.** Só o app nativo (este projeto) desenha uma imagem separada na tela externa — é exatamente o problema que ele resolve.
- **Nenhum app de iPhone ou de Mac roda dentro das janelas.** O iOS não permite que um app mostre outros apps na tela externa. O desktop usa o navegador (WebKit) e seus próprios apps embutidos (Arquivos, Notas, Calculadora etc.).
- **Iframes têm limites:** sites com `X-Frame-Options` / `frame-ancestors` (Google, bancos, alguns logins/pagamentos) podem recusar carregar dentro de uma janela do shell ou recusar cliques vindos da tela externa. Use o botão *"Abrir no telefone"* nesses casos. A correção definitiva é um WKWebView nativo por janela (próximo passo).
- **Trackpad do telefone ainda não move o cursor da TV** nesta v0.1 — ele move um cursor virtual na tela do telefone e registra a posição no log. A ligação com o desktop via bridge é o próximo passo.
- **Arquivos:** abrir/salvar arquivos de verdade (iCloud Drive, USB, sandbox) ainda é stub no bridge. O shell tem seu próprio gerenciador de arquivos interno.
- **Não testado em Xcode aqui:** este projeto foi montado num ambiente Linux, sem Xcode. O `project.pbxproj` foi verificado localmente (todas as fontes/recursos referenciados, YAML do workflow válido), mas a **primeira compilação precisa ser feita no Xcode** (ou pelo GitHub Actions) — erros de SDK/versão do Xcode podem aparecer e precisar de ajuste.

## Próximos passos

1. Primeira build no GitHub Actions e instalação via AltStore.
2. Testar a cena externa de verdade na TV (USB-C → HDMI).
3. Ligar o trackpad do telefone ao cursor do desktop via bridge.
4. Um WKWebView nativo por janela de navegador (fim do limite de iframe).
5. Arquivos reais: `UIDocumentPickerViewController` + sandbox/iCloud Drive.
6. Ícone do app (o `AppIcon` atual é um placeholder vazio).
7. No iOS 26/27, confirmar o registro do acessório de tela externa (`UISceneAccessory.externalNonInteractive`, ver comentário em `AppDelegate.swift`).

## Licença

Código Swift e documentação: uso livre para este projeto pessoal. O shell `index.html` é um protótipo original criado para este projeto. Bibliotecas de terceiros, se adicionadas no futuro, devem ter sua licença respeitada (ex.: Apache-2.0 / MIT) e o aviso de licença mantido.
