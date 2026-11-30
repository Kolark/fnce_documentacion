#!/usr/bin/env bash
# Publica la ayuda en Cloud Run: compila con las direcciones de `.env` y sube `dist/` en una imagen nginx.
#   bash documentacion/deploy/cloudrun.sh
set -euo pipefail

PROJECT="${PROJECT:-suelica}"
REGION="${REGION:-us-central1}"
SERVICE="${SERVICE:-suelica-ayuda}"
IMAGE="$REGION-docker.pkg.dev/$PROJECT/suelica/ayuda:$(date +%Y%m%d-%H%M)"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

cd "$ROOT"
[ -f .env ] || { echo "Falta .env (copia .env.example y pon SITE_URL y PLATFORM_URL)"; exit 1; }
npm ci
npm run build

context="$(mktemp -d)"
cp -r dist "$context/"
cp deploy/Dockerfile deploy/nginx.conf "$context/"
(cd "$context" && gcloud --project "$PROJECT" builds submit . --tag "$IMAGE")
rm -rf "$context"

gcloud --project "$PROJECT" run deploy "$SERVICE" --image "$IMAGE" --region "$REGION" --quiet \
  --service-account "suelica-run@$PROJECT.iam.gserviceaccount.com" \
  --allow-unauthenticated --memory 256Mi --cpu 1 --min-instances 0 --max-instances 2
gcloud --project "$PROJECT" run services describe "$SERVICE" --region "$REGION" --format='value(status.url)'
