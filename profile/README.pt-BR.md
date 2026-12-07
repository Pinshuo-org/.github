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

<p>Um método de entrada em que pinyin e voz compartilham uma sessão e os motores por trás podem ser substituídos.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>Visão geral do produto</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Documentação</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Código-fonte</a>
</p>

</div>

---

## Em resumo

- **Uma sessão.** Pinyin e voz são concluídos na mesma sessão de entrada, sem alternar entre os dois modos.
- **Backends substituíveis.** O frontend conversa apenas com o Gateway. Adicionar um backend significa adicionar um contêiner e registrá-lo na configuração do Gateway.
- **Frontends nativos.** O frontend roda na máquina do usuário e é feito de forma nativa sempre que possível.
- **Contratos antes das implementações.** O frontend, os backends e os dados enviados para fora têm, cada um, um contrato independente de linguagem.

## Como tudo se encaixa

Frontend nativo → contêiner Gateway → vários contêineres de backend (pinyin, voz). O Gateway agrega, escolhe e ordena os resultados e os devolve ao frontend. Tudo, exceto o frontend, é implantado como contêineres.

## Repositórios

| Repositório | Conteúdo |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | O produto: contratos de protocolo, Gateway, backends e frontends. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | O site de documentação, publicado em [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Licença

Os repositórios do Pinshuo são publicados sob Apache-2.0; veja o `LICENSE` de cada repositório.
