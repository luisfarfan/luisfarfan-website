# Cloudflare y GoDaddy

El Worker `luisfarfan-website` sirve `dist/` como Static Assets. Las peticiones a archivos estáticos son gratuitas e ilimitadas y admiten archivos de hasta 25 MiB. La configuración es independiente de AWS. [Facturación y límites](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)

Las capturas y el video corto se versionan con el sitio. Static Assets responde sin rangos parciales, algo que puede afectar la reproducción de video en Safari. La ficha incluye un enlace directo al archivo. R2 Standard ofrece 10 GB-mes, un millón de operaciones clase A y diez millones clase B al mes en su nivel gratuito, con cargos por exceso. No hay un bucket configurado. Para video de mayor tamaño, validar rangos y revisar el presupuesto antes de provisionar. [Precios de R2](https://developers.cloudflare.com/r2/pricing/)

## GitHub Actions

El workflow `Website` instala desde el lockfile, ejecuta el check de Astro, genera el sitio y hace un dry run de Wrangler. Usa el runner hospedado de GitHub para este repositorio público. No hay runner self-hosted registrado en el repositorio.

En **Settings → Secrets and variables → Actions**, configura:

- Variable `CLOUDFLARE_ACCOUNT_ID` con el ID de la cuenta.
- Variable `CLOUDFLARE_SMOKE_URL` con el Worker por verificar. Para empezar, usa `https://luisfarfan-website.<subdominio-de-la-cuenta>.workers.dev`. Tras el cambio de DNS, usa `https://luisfarfan.me`.
- Secret `CLOUDFLARE_API_TOKEN` con un token de la cuenta para crear el Worker y publicar versiones. Usa la plantilla **Edit Cloudflare Workers**, acotada a esa cuenta. La conexión inicial del dominio se hace desde el panel.

Ejecuta `Website` sobre `main` desde Actions. Los siguientes pushes despliegan y verifican portada, páginas de producto, RSS, sitemap, redirección y 404. Si las variables están ausentes, el CI valida el build y omite el despliegue. [Permisos de Workers](https://developers.cloudflare.com/workers/authorization/workers/)

## DNS y HTTPS

GoDaddy responde como DNS autoritativo con `ns65.domaincontrol.com` y `ns66.domaincontrol.com`. El A del dominio raíz apunta a `137.184.146.241`.

1. Añade `luisfarfan.me` a Cloudflare como zona **Free**. Exporta los registros de GoDaddy y compara todos los registros con la zona nueva, incluidos correo, verificaciones y subdominios. Si hay un DS de la configuración actual, retíralo antes de cambiar los nameservers y reactiva DNSSEC después de verificar la delegación.
2. En GoDaddy, reemplaza los servidores actuales por el par exacto que asigne Cloudflare. Puedes conservar GoDaddy como registrador. Espera la activación de la zona. [Configuración DNS primaria](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
3. Con el Worker verificado, adjunta `luisfarfan.me` desde **Workers & Pages → luisfarfan-website → Settings → Domains & Routes → Add → Custom Domain**. Reemplaza el registro web incompatible si el panel lo solicita. Cloudflare crea el registro y emite el certificado. Activa **Always Use HTTPS** cuando Universal SSL esté activo. Si publicas `www`, añade ese host como dominio y una redirección de zona al dominio raíz. [Workers Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
4. Ejecuta `node scripts/smoke.mjs https://luisfarfan.me`. Verifica nameservers, certificado, redirección HTTP y correo si aplica. Actualiza `CLOUDFLARE_SMOKE_URL` al dominio definitivo.
