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

<p>El pinyin y la voz comparten una sesión de entrada. Pinshuo consulta a la vez los motores que eliges y pone primero el resultado más probable. Puedes cambiar de motor o añadir el tuyo.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>Descargar e instalar</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">Resumen del producto</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Documentación</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Código fuente</a>
</p>

<p>La voz funciona hoy solo en Linux. Windows tiene solo pinyin; macOS está previsto.</p>

</div>

---

![Pinshuo en corte transversal: teclado y voz entran en una misma sesión y el texto llega a la aplicación que estás usando.](./assets/org-session.en.avif)

## De un vistazo

- **Una sola sesión.** El pinyin y la voz se completan en la misma sesión de entrada, sin cambiar entre los dos modos.
- **Backends intercambiables.** El frontend solo habla con el Gateway. Añadir un backend significa añadir un contenedor y registrarlo en la configuración del Gateway.
- **Frontends nativos.** El frontend se ejecuta en la máquina del usuario y se implementa de forma nativa siempre que es posible.
- **Contratos antes que implementaciones.** El frontend, los backends y los datos salientes tienen cada uno un contrato independiente del lenguaje.

## Cómo encaja todo

Frontend nativo → contenedor Gateway → varios contenedores backend (pinyin, voz). El Gateway agrega, selecciona y ordena los resultados y se los devuelve al frontend. Todo excepto el frontend se despliega como contenedores.

![Arquitectura de Pinshuo: frontend nativo, Gateway y contenedores de backend intercambiables para pinyin y voz.](./assets/org-architecture.en.avif)

![Varios motores a la vez: el pinyin se fusiona en una sola lista de candidatos; la voz se une o se somete a una tarjeta de elección.](./assets/org-multi.en.avif)

## Preguntas frecuentes

**¿Por qué contenerizar un método de entrada?**

El Gateway y los motores de backend se ejecutan como contenedores; el frontend sigue siendo nativo porque se integra en el framework de métodos de entrada de tu sistema. Así puedes cambiar un motor sin tocar el frontend, un motor averiado no detiene la escritura (comprobaciones de estado, respaldo por tiempo de espera, reconexión) y los backends pueden estar en esta máquina, en la red local o en remoto. El precio: podman sin privilegios, algo más de memoria y unos milisegundos más por tecla ([medido una sola vez, en una sola máquina](https://pinshuo.hagicode.com/en-US/compare/measurements/): unos 3,4 a 4,5 ms en la parte del motor).

**¿En qué se diferencia Pinshuo mini del Pinshuo completo?**

[Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini) es la versión reducida: solo pinyin, un único backend de pinyin a la vez (Wanxiang por defecto), candidatos en la ventana propia de cada framework, sin proceso auxiliar de interfaz y todavía en versión de prueba. El Pinshuo completo reúne pinyin y voz en una sola sesión, deja que cada uno use varios motores a la vez y elige el mejor resultado, y tiene un proceso auxiliar que dibuja las tarjetas de candidatos y el panel de voz. El protocolo de mini es un subconjunto del completo, y ambos pueden instalarse a la vez.

**¿Cuál debería instalar?**

Entrada de voz o varios motores a la vez: el Pinshuo completo (de momento la voz solo está en Linux). Solo pinyin, o para ver cómo es «frontend y motor por separado»: Pinshuo mini. Solo un buen pinyin Wanxiang: instala Wanxiang directamente, que es más sencillo y más maduro.

Más respuestas: [FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini frente a instalar Wanxiang directamente](https://pinshuo.hagicode.com/en-US/compare/) (la documentación solo existe por ahora en chino simplificado e inglés).

## Repositorios

| Repositorio | Contenido |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | El producto: contratos de protocolo, Gateway, backends y frontends. |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | La versión reducida: solo pinyin, un backend Wanxiang, sin voz ni asistente de interfaz. |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Temas de ventana de candidatos de Rime para Weasel (Windows), Squirrel (macOS) y fcitx5-rime (Linux), con los colores de Pinshuo. |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | Scripts de empaquetado y publicación para cada canal, independientes de la plataforma de CI. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | El sitio de documentación, publicado en [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Soporte y licencia

Preguntas y errores: [Issues](https://github.com/Pinshuo-org/pinshuo/issues). Todas las versiones, con sumas de comprobación: [Releases](https://github.com/Pinshuo-org/pinshuo/releases).

Los repositorios de Pinshuo se publican bajo Apache-2.0; consulta el `LICENSE` de cada repositorio.
