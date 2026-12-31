#!/bin/sh
# Builds the book data and the API into website/site, and copies in the design system. Needs Node.js.
set -e
cd "$(dirname "$0")"
mkdir -p site/data site/design
cp ../design-system/dist/kardec.css ../design-system/dist/theme.js ../design-system/fonts/*.woff2 ../design-system/fonts/*.css ../design-system/fonts/*-LICENSE.txt site/design/
node scripts/build-data.mjs ../plugins/kardec-original-texts/skills/kardec-original-texts/references site/data
node scripts/build-api.mjs site ../translations
