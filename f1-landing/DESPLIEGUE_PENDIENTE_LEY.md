# DESPLIEGUE PENDIENTE POR VETO DE LEY — f1-automatizacion-b2b (Kreta Software)
# Puente (4. Ingeniería, Infra, QA & Seguridad/Legal) — pulso 2026-12-16

## Estado del activo
- Proyecto: `f1-automatizacion-b2b` — landing B2B n8n OSS (empresa/proyectos/f1-landing/)
- Código: `index.html`, `privacidad.html`, `terminos.html`, `reembolsos.html` — construido y revisado (ORDEN-PUENTE-001).
- Publicación: **BLOQUEADA** — `ley_signoff=BLOCKED`, `can_launch_public=false` (BITACORA_PRESIDENCIA, ORDEN-CEO-20261216-003, re-gate ejecutado resultado BLOCKED por gates humanos).
- Cuenta de hosting registrada: `f1-landing-kreta-software` (Empresa/Operaciones/cuentas_activas.json).

## Gates de puente (verificados con salida real, este pulso)
- `zero_pii_secret_gate.py` sobre `Empresa/proyectos/f1-landing/`: OK, 0 hallazgos (sin PII, sin secretos, sin rutas de usuario de Windows).
- `pac_guard.py --project f1-automatizacion-b2b --division div-1-b2b --dir Empresa/proyectos/f1-landing/`: TIER_1 OK (`zero_pii_ok=true`, `firewall_ok=true`, `copy_lint=skipped`).
- QA de navegador: aprobado (ORDEN-PUENTE-001).
- Nota intencional: las páginas legales contienen `DATO_FALTANTE` (pendiente formalización fiscal; no se inventan datos). Correcto por Zero-PII, pero impide firma de `ley` hasta completar ARCA / circuito de facturación.

## Despliegue $0 preparado (no ejecutado este pulso)
- Cloudflare Pages: `Empresa/proyectos/f1-landing/wrangler.toml` (name `f1-landing-kreta-software`, estático, observabilidad ON). Comando: `wrangler pages deploy .` — sin cuenta, sin tarjeta.
- CI Linux: `.github/workflows/holding-ci.yml` (ubuntu-latest: zero_pii + pac_guard + pytest + gitleaks).
- Contenedor Linux: `Empresa/deploy/Dockerfile` (office_server.py, puertos 8377 NIM proxy / 8787 Agent-Town Office).
- Turso: no usado en este activo; la BD edge es Cloudflare D1 (`hermes_edge`, `Empresa/deploy/cloudflare_edge/`).

## Bloqueo pendiente (no es de puente)
- KYC humana `KYC-ARCA-FACTURA-E` pendiente: Presidente habilita ARCA Punto de Venta Factura E.
- Cuentas de cobro: MercadoPago (ARS) ACTIVO; PayPal/MoR (USD) en `PENDING_SETUP` (BITACORA_PRESIDENCIA).
- Hasta que `ley` levante el veto: **no deploy público, no envío de copy externo con placeholders**.

## Siguiente departamento
- `ley`: levantar veto (ARCA + formalización fiscal).
- Una vez liberado: puente ejecuta `wrangler pages deploy .`, verifica publicación y pasa testigo a `arriba` / `impulso`.
