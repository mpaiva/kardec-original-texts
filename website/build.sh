#!/bin/sh
# Builds the book data and the API into website/site, and copies in the design system. Needs Node.js.
set -e
cd "$(dirname "$0")"
mkdir -p site/data site/design site/icons
cp ../design-system/dist/kardec.css ../design-system/dist/theme.js ../design-system/fonts/*.woff2 ../design-system/fonts/*.css ../design-system/fonts/*-LICENSE.txt site/design/
cp ../design-system/app-icon/*.svg ../design-system/app-icon/*.png site/icons/
node scripts/build-data.mjs ../plugins/kardec-original-texts/skills/kardec-original-texts/references site/data
node scripts/check-questions.mjs site
node scripts/build-api.mjs site ../translations
# TheKardecCode, the app at kardec.dev/code/
node ../code/scripts/book.mjs site/api/v1
node ../code/scripts/offline.mjs
rm -rf site/code && cp -R ../code/www site/code
node scripts/build-offline.mjs site
