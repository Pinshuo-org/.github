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

<p>Le pinyin et la voix partagent une même session de saisie. Pinshuo interroge en même temps les moteurs que vous choisissez et place le résultat le plus probable en tête. Vous pouvez changer de moteur ou ajouter le vôtre.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/download/"><strong>Télécharger et installer</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/">Présentation du produit</a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Documentation</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Code source</a>
</p>

<p>La voix fonctionne aujourd'hui sous Linux uniquement. Windows n'a que le pinyin ; macOS est prévu.</p>

</div>

---

![Pinshuo en coupe : clavier et voix arrivent dans une même session et le texte atterrit dans l'application que vous utilisez.](./assets/org-session.en.avif)

## En bref

- **Une seule session.** Le pinyin et la voix se terminent dans la même session de saisie, sans basculer entre les deux modes.
- **Backends remplaçables.** Le frontend ne parle qu'à la Gateway. Ajouter un backend revient à ajouter un conteneur et à l'enregistrer dans la configuration de la Gateway.
- **Frontends natifs.** Le frontend s'exécute sur la machine de l'utilisateur et est réalisé de façon native partout où c'est possible.
- **Les contrats avant les implémentations.** Le frontend, les backends et les données sortantes ont chacun un contrat indépendant du langage.

## Comment tout s'articule

Frontend natif → conteneur Gateway → plusieurs conteneurs backend (pinyin, voix). La Gateway agrège, sélectionne et classe les résultats, puis les renvoie au frontend. Tout, sauf le frontend, est déployé sous forme de conteneurs.

![Architecture de Pinshuo : frontend natif, Gateway et conteneurs de backends interchangeables pour le pinyin et la voix.](./assets/org-architecture.en.avif)

![Plusieurs moteurs en même temps : le pinyin est fusionné en une seule liste de candidats ; la voix est fusionnée, ou soumise à une carte de choix.](./assets/org-multi.en.avif)

## Questions fréquentes

**Pourquoi conteneuriser une méthode de saisie ?**

La Gateway et les moteurs de backend tournent dans des conteneurs ; le frontend reste natif, car il s'intègre au framework de méthode de saisie de votre système. On peut ainsi changer de moteur sans toucher au frontend, un moteur défaillant ne bloque pas la saisie (contrôles de santé, repli sur délai dépassé, reconnexion), et les backends peuvent se trouver sur cette machine, sur le réseau local ou à distance. Le prix : podman sans privilèges, un peu de mémoire en plus et quelques millisecondes de plus par touche ([mesuré une seule fois, sur une seule machine](https://pinshuo.hagicode.com/en-US/compare/measurements/) : environ 3,4 à 4,5 ms pour la partie moteur).

**En quoi Pinshuo mini diffère-t-il du Pinshuo complet ?**

[Pinshuo mini](https://github.com/Pinshuo-org/pinshuo-mini) est la version allégée : pinyin uniquement, un seul backend de pinyin à la fois (Wanxiang par défaut), candidats dans la fenêtre propre à chaque framework, pas de processus d'interface auxiliaire, et encore une version d'essai. Le Pinshuo complet réunit pinyin et voix dans une même session, permet à chacun d'utiliser plusieurs moteurs en même temps en retenant le meilleur résultat, et dispose d'un processus d'interface qui dessine les cartes de candidats et le panneau vocal. Le protocole de mini est un sous-ensemble du complet, et les deux peuvent être installés côte à côte.

**Lequel dois-je installer ?**

Saisie vocale ou plusieurs moteurs en même temps : le Pinshuo complet (la voix n'est disponible que sous Linux pour l'instant). Pinyin seul, ou pour voir ce que donne « frontend et moteur séparés » : Pinshuo mini. Juste un bon pinyin Wanxiang : installez Wanxiang directement, c'est plus simple et plus mûr.

Plus de réponses : [FAQ](https://pinshuo.hagicode.com/en-US/faq/) · [Pinshuo mini comparé à l'installation directe de Wanxiang](https://pinshuo.hagicode.com/en-US/compare/) (la documentation n'existe pour l'instant qu'en chinois simplifié et en anglais).

## Dépôts

| Dépôt | Contenu |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | Le produit : contrats de protocole, Gateway, backends et frontends. |
| [pinshuo-mini](https://github.com/Pinshuo-org/pinshuo-mini) | La version allégée : pinyin seulement, un backend Wanxiang, sans voix ni assistant d'interface. |
| [pinshuo-rime-themes](https://github.com/Pinshuo-org/pinshuo-rime-themes) | Thèmes de fenêtre de candidats Rime pour Weasel (Windows), Squirrel (macOS) et fcitx5-rime (Linux), aux couleurs de Pinshuo. |
| [pinshuo-release-kit](https://github.com/Pinshuo-org/pinshuo-release-kit) | Scripts d'empaquetage et de publication pour chaque canal, indépendants de la plateforme de CI. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | Le site de documentation, publié sur [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Support et licence

Questions et bogues : [Issues](https://github.com/Pinshuo-org/pinshuo/issues). Toutes les versions, avec sommes de contrôle : [Releases](https://github.com/Pinshuo-org/pinshuo/releases).

Les dépôts Pinshuo sont publiés sous Apache-2.0, voir le fichier `LICENSE` de chaque dépôt.
