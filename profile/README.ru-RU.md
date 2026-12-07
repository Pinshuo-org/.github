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

<p><strong>Одна сессия для пиньиня и голоса. Движки за ней можно заменять.</strong></p>

<p>Метод ввода, в котором пиньинь и голос используют одну сессию, а движки за ней взаимозаменяемы.</p>

<p>
  <a href="https://pinshuo.hagicode.com/en-US/product-overview/"><strong>Обзор продукта</strong></a>
  ·
  <a href="https://pinshuo.hagicode.com/en-US/">Документация</a>
  ·
  <a href="https://github.com/Pinshuo-org/pinshuo">Исходный код</a>
</p>

</div>

---

## Коротко

- **Одна сессия.** Пиньинь и голос завершаются в одной и той же сессии ввода, переключаться между двумя способами ввода не нужно.
- **Заменяемые бэкенды.** Фронтенд общается только с Gateway. Чтобы добавить бэкенд, достаточно добавить контейнер и зарегистрировать его в конфигурации Gateway.
- **Нативные фронтенды.** Фронтенд работает на компьютере пользователя и, где это возможно, реализуется нативно.
- **Контракты раньше реализации.** У фронтенда, бэкендов и исходящих данных есть по отдельному контракту, не зависящему от языка.

## Как всё устроено

Нативный фронтенд → контейнер Gateway → несколько контейнеров бэкендов (пиньинь, голос). Gateway собирает, отбирает и ранжирует результаты и возвращает их фронтенду. Всё, кроме фронтенда, разворачивается в контейнерах.

## Репозитории

| Репозиторий | Что внутри |
| --- | --- |
| [pinshuo](https://github.com/Pinshuo-org/pinshuo) | Сам продукт: контракты протоколов, Gateway, бэкенды и фронтенды. |
| [Pinshuo.Docs](https://github.com/Pinshuo-org/Pinshuo.Docs) | Сайт документации, опубликован по адресу [pinshuo.hagicode.com](https://pinshuo.hagicode.com). |

## Лицензия

Репозитории Pinshuo распространяются под Apache-2.0, см. файл `LICENSE` в каждом репозитории.
