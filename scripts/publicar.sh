#!/bin/zsh
# Publica o site direto na Hostinger por SSH (rsync), sem zip.
#
# Conta da Hostinger fora do repositório, em ~/.config/hostinger/conta.env:
#   HOSTINGER_HOST=<IP do "Acesso SSH" no hPanel>
#   HOSTINGER_PORTA=65002
#   HOSTINGER_USUARIO=<usuário u123456789>
#
# Entra com a chave SSH da máquina (~/.ssh/id_ed25519); não guarda senha.
# Uso: npm run publicar             (monta e publica)
#      npm run publicar -- --ensaio (mostra o que subiria, sem subir)
set -euo pipefail
cd "$(dirname "$0")/.."

DOMINIO=aquacentervilaguilherme.com.br
SITE=https://$DOMINIO
CFG="${HOSTINGER_ENV:-$HOME/.config/hostinger/conta.env}"
[ -f "$CFG" ] || { echo "Falta o arquivo $CFG com HOSTINGER_HOST e HOSTINGER_USUARIO." >&2; exit 1; }
source "$CFG"
: "${HOSTINGER_HOST:?falta HOSTINGER_HOST em $CFG}"
: "${HOSTINGER_USUARIO:?falta HOSTINGER_USUARIO em $CFG}"
PORTA="${HOSTINGER_PORTA:-65002}"
DEST="$HOSTINGER_USUARIO@$HOSTINGER_HOST:domains/$DOMINIO/public_html/"
SSH="ssh -p $PORTA -o BatchMode=yes -o ConnectTimeout=15"

ENSAIO=""
[ "${1:-}" = "--ensaio" ] && ENSAIO="--dry-run"

if [ -z "$ENSAIO" ] && [ -n "$(git status --porcelain -- src public astro.config.mjs package.json)" ]; then
  echo "Há mudanças não commitadas no site. Commite antes de publicar." >&2
  exit 1
fi

echo "→ montando"
rm -rf dist
SITE_URL=$SITE BASE_PATH=/ STAGING=false npx astro build
[ -f dist/index.html ] || { echo "dist/index.html não foi gerado" >&2; exit 1; }
if grep -rqE '\((width|height) *[<>]=?' dist --include='*.css'; then
  echo "CSS com media query na sintaxe nova: quebra o iPhone com iOS 15 (ver astro.config.mjs)." >&2
  exit 1
fi
CSS=$(grep -o '_astro/[A-Za-z0-9_.-]*\.css' dist/index.html | head -1)

# Primeiro os arquivos com nome novo (_astro); as páginas vão por último.
# Nada é apagado no servidor.
echo "→ enviando arquivos ${ENSAIO:+(ensaio, nada sobe)}"
rsync -rz --checksum $ENSAIO --itemize-changes -e "$SSH" --exclude .DS_Store dist/_astro/ "${DEST}_astro/"
rsync -rz --checksum $ENSAIO --itemize-changes -e "$SSH" --exclude .DS_Store --exclude _astro dist/ "$DEST"
[ -n "$ENSAIO" ] && { echo "Ensaio concluído: nada foi publicado."; exit 0; }

echo "→ conferindo o site"
for i in 1 2 3 4 5 6; do
  if curl -s -m 20 "$SITE/?v=$(date +%s)" | grep -q "$CSS"; then
    echo "No ar em $SITE (commit $(git rev-parse --short HEAD))"
    exit 0
  fi
  sleep 5
done
echo "Os arquivos subiram, mas $SITE ainda não mostra $CSS (pode ser cache da Hostinger)." >&2
exit 2
