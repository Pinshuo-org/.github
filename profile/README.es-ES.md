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

<p><strong>Una sola sesión para pinyin y voz. Los motores de detrás son intercambiables.</strong></p>

<p>Un método de entrada donde el pinyin y la voz comparten una sesión y los motores que hay detrás se pueden reemplazar.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>Resumen del producto</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Documentación</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Código fuente</a>
</p>

</div>

---

## De un vistazo

- **Una sola sesión.** El pinyin y la voz se completan en la misma sesión de entrada, sin cambiar entre los dos modos.
- **Backends intercambiables.** El frontend solo habla con el Gateway. Añadir un backend significa añadir un contenedor y registrarlo en la configuración del Gateway.
- **Frontends nativos.** El frontend se ejecuta en la máquina del usuario y se implementa de forma nativa siempre que es posible.
- **Contratos antes que implementaciones.** El frontend, los backends y los datos salientes tienen cada uno un contrato independiente del lenguaje.

## Cómo encaja todo

Frontend nativo → contenedor Gateway → varios contenedores backend (pinyin, voz). El Gateway agrega, selecciona y ordena los resultados y se los devuelve al frontend. Todo excepto el frontend se despliega como contenedores.

## Repositorios

| Repositorio | Contenido |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | El producto: contratos de protocolo, Gateway, backends y frontends. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | El sitio de documentación, publicado en [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Licencia

Los repositorios de Pinshuo se publican bajo Apache-2.0; consulta el `LICENSE` de cada repositorio.
