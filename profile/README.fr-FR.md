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

<p><strong>Une seule session pour le pinyin et la voix. Les moteurs derrière sont remplaçables.</strong></p>

<p>Une méthode de saisie où le pinyin et la voix partagent une même session, et dont les moteurs sont remplaçables.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>Présentation du produit</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Documentation</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Code source</a>
</p>

</div>

---

## En bref

- **Une seule session.** Le pinyin et la voix se terminent dans la même session de saisie, sans basculer entre les deux modes.
- **Backends remplaçables.** Le frontend ne parle qu'à la Gateway. Ajouter un backend revient à ajouter un conteneur et à l'enregistrer dans la configuration de la Gateway.
- **Frontends natifs.** Le frontend s'exécute sur la machine de l'utilisateur et est réalisé de façon native partout où c'est possible.
- **Les contrats avant les implémentations.** Le frontend, les backends et les données sortantes ont chacun un contrat indépendant du langage.

## Comment tout s'articule

Frontend natif → conteneur Gateway → plusieurs conteneurs backend (pinyin, voix). La Gateway agrège, sélectionne et classe les résultats, puis les renvoie au frontend. Tout, sauf le frontend, est déployé sous forme de conteneurs.

## Dépôts

| Dépôt | Contenu |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | Le produit : contrats de protocole, Gateway, backends et frontends. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | Le site de documentation, publié sur [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Licence

Les dépôts Pinshuo sont publiés sous Apache-2.0, voir le fichier `LICENSE` de chaque dépôt.
