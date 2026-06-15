#!/usr/bin/env bash
# Optional pre-commit secret scan via gitleaks.
# Does not fail if gitleaks is not installed (documented in README).
set -euo pipefail

if ! command -v gitleaks >/dev/null 2>&1; then
  echo "[check-secrets] gitleaks not installed; skipping (see README)."
  exit 0
fi

gitleaks protect --staged --no-banner
