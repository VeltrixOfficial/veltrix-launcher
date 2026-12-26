# Сайт VELTRIX

[Открыть сайт](https://nikitamokrinskiy09-eng.github.io/veltrix-launcher/)

Ветка main содержит исходники в папке site. GitHub Pages публикует корень ветки gh-pages при каждом обновлении этой ветки.

## Проверка и сборка

В папке site запустите команды с Node.js 22 или 24.

```sh
npm ci
npm run dev
```

Локальный сайт работает по адресу http://localhost:3000/. Для публикации выполните `npm run build`. Сборка использует публичные адреса из .env.production и создаёт папку out с файлом .nojekyll. В ней нет ZIP-архива лаунчера.

## Обновление сайта

Сохраните изменения исходников в main. Чтобы обновить публикацию, из папки site выполните следующие команды в Git Bash или Bash. В качестве рабочей папки используйте новый путь, если ../pages-export уже существует.

```sh
npm run build
git clone --branch gh-pages --single-branch https://github.com/nikitamokrinskiy09-eng/veltrix-launcher.git ../pages-export
cp -R out/. ../pages-export/
git -C ../pages-export add .
git -C ../pages-export status --short
git -C ../pages-export commit -m "Update VELTRIX site"
git -C ../pages-export push origin gh-pages
```

При удалении страниц из исходников проверьте, что старые страницы тоже удалены из копии gh-pages. В разделе Actions дождитесь завершения pages build and deployment.

## Новая версия лаунчера

- После публикации ZIP в GitHub Releases укажите его прямую ссылку в поле portable.url файла src/config/downloads.json. Пока ссылка пуста, сайт направляет посетителей в раздел Releases.
- Укажите версию и дату в src/config/downloads.json. Добавьте запись в src/config/releases.json.
- Когда вход через Microsoft заработает, обновите microsoftAuth в src/config/site.config.ts и описание статуса в README, разделе English, FAQ, документации и политике конфиденциальности. Не размещайте секреты и токены в исходниках.
