#!/bin/sh
# Builds the book data and the API into website/site. Needs Node.js.
set -e
cd "$(dirname "$0")"
mkdir -p site/data
node scripts/build-data.mjs ../plugins/kardec-original-texts/skills/kardec-original-texts/references site/data
node scripts/build-api.mjs site ../translations
