<div align="center">

<img src="./assets/logo.svg" alt="Pinshuo" width="96" />

# Pinshuo(拼说)

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-Hant.md">繁體中文</a> ·
  <a href="./README.ja-JP.md">日本語</a> ·
  <a href="./README.ko-KR.md">한국어</a> ·
  <a href="./README.de-DE.md">Deutsch</a> ·
  <a href="./README.fr-FR.md">Français</a> ·
  <a href="./README.es-ES.md">Español</a> ·
  <a href="./README.pt-BR.md">Português (Brasil)</a> ·
  <a href="./README.ru-RU.md">Русский</a>
</p>

<p><strong>Uma sessão para pinyin e voz. Os motores por trás são substituíveis.</strong></p>

<p>Pinyin e voz compartilham uma sessão de entrada. O Pinshuo consulta ao mesmo tempo os mecanismos que você escolhe e coloca primeiro o resultado mais provável. Dá para trocar de mecanismo ou adicionar o seu.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>Baixar e instalar</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">Visão geral do produto</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Documentação</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Código-fonte</a>
</p>

<p>A voz funciona hoje só no Linux. O Windows tem apenas pinyin; o macOS está planejado.</p>

</div>

---

![Pinshuo em corte: teclado e voz entram na mesma sessão e o texto chega ao aplicativo que você está usando.](./assets/org-session.en.avif)

## Em resumo

- **Uma sessão.** Pinyin e voz são concluídos na mesma sessão de entrada, sem alternar entre os dois modos.
- **Backends substituíveis.** O frontend conversa apenas com o Gateway. Adicionar um backend significa adicionar um contêiner e registrá-lo na configuração do Gateway.
- **Frontends nativos.** O frontend roda na máquina do usuário e é feito de forma nativa sempre que possível.
- **Contratos antes das implementações.** O frontend, os backends e os dados enviados para fora têm, cada um, um contrato independente de linguagem.

## Como tudo se encaixa

Frontend nativo → contêiner Gateway → vários contêineres de backend (pinyin, voz). O Gateway agrega, escolhe e ordena os resultados e os devolve ao frontend. Tudo, exceto o frontend, é implantado como contêineres.

![Arquitetura do Pinshuo: frontend nativo, Gateway e contêineres de backend intercambiáveis para pinyin e voz.](./assets/org-architecture.en.avif)

![Vários motores ao mesmo tempo: o pinyin é fundido em uma única lista de candidatos; a voz é mesclada ou vai para um cartão de escolha.](./assets/org-multi.en.avif)

## Perguntas frequentes

**Por que conteinerizar um método de entrada?**

O Gateway e os mecanismos de backend rodam como contêineres; o frontend continua nativo porque se integra ao framework de métodos de entrada do seu sistema. Assim, dá para trocar um mecanismo sem mexer no frontend, um mecanismo com defeito não trava a digitação (verificações de saúde, fallback por tempo esgotado, reconexão) e os backends podem ficar nesta máquina, na rede local ou remotamente. O preço: podman rootless, um pouco mais de memória e alguns milissegundos a mais por tecla ([medido uma única vez, em uma única máquina](https://pinshuo.hagicode.com/en-US/compare/measurements/): cerca de 3,4 a 4,5 ms na parte do mecanismo).

**Como o Pinshuo mini difere do Pinshuo completo?**

O [Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini) é a versão reduzida: só pinyin, um backend de pinyin por vez (Wanxiang por padrão), candidatos na janela própria de cada framework, sem processo auxiliar de interface e ainda em versão de teste. O Pinshuo completo reúne pinyin e voz em uma única sessão, deixa cada um usar vários mecanismos ao mesmo tempo e escolhe o melhor resultado, e tem um processo auxiliar que desenha os cartões de candidatos e o painel de voz. O protocolo do mini é um subconjunto do completo, e os dois podem ser instalados lado a lado.

**Qual devo instalar?**

Entrada de voz ou vários mecanismos ao mesmo tempo: o Pinshuo completo (por enquanto a voz só existe no Linux). Só pinyin, ou para ver como é "frontend e mecanismo separados": Pinshuo mini. Só um bom pinyin Wanxiang: instale o Wanxiang diretamente, que é mais simples e mais maduro.

Mais respostas: [FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini versus instalar o Wanxiang diretamente](https://pinshuo.hagicode.com/en-US/compare/) (a documentação existe por enquanto apenas em chinês simplificado e inglês).

## Repositórios

| Repositório | Conteúdo |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | O produto: contratos de protocolo, Gateway, backends e frontends. |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | A versão enxuta: só pinyin, um backend Wanxiang, sem voz e sem assistente de interface. |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Temas da janela de candidatos do Rime para Weasel (Windows), Squirrel (macOS) e fcitx5-rime (Linux), nas cores do Pinshuo. |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | Scripts de empacotamento e publicação para cada canal, independentes da plataforma de CI. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | O site de documentação, publicado em [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Suporte e licença

Dúvidas e bugs: [Issues](https://github.com/Pinshuo-org/pinshuo/issues). Todas as versões, com somas de verificação: [Releases](https://github.com/Pinshuo-org/pinshuo/releases).

Os repositórios do Pinshuo são publicados sob Apache-2.0; veja o `LICENSE` de cada repositório.
