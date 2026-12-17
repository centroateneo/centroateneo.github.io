# Guía de configuración de servicios

Esta guía es para el titular. Cada paso crea una cuenta o una clave que **solo tú** debes ver y pegar.
Nunca pegues claves secretas en el chat, en un archivo del repositorio ni en un correo.

Tiempo estimado: 30 minutos.

---

## 1. Supabase (base de datos del verificador)

Usa un **proyecto nuevo**, separado de tu otra app. Así una no afecta a la otra.

1. Entra a <https://supabase.com/dashboard> y pulsa **New project**.
2. Datos del proyecto:
   - **Name:** `ateneo`
   - **Database password:** pulsa *Generate a password* y **guárdala** en tu gestor de contraseñas.
   - **Region:** `South America (São Paulo)` (`sa-east-1`), la más cercana a Pucallpa.
   - **Plan:** Free.
3. Espera a que el proyecto termine de crearse (1 o 2 minutos).
4. Anota estos valores (están en **Project Settings**):

| Valor | Dónde está | ¿Es secreto? |
|---|---|---|
| Project ref | *General* → *Project ID* (unas 20 letras) | No |
| Project URL | *Data API* → *Project URL* (`https://<ref>.supabase.co`) | No |
| `anon` key | *API Keys* → *anon public* | No (es pública) |
| `service_role` key | *API Keys* → *service_role* | **Sí** |

5. Crea un **token de acceso** para que GitHub pueda desplegar:
   <https://supabase.com/dashboard/account/tokens> → **Generate new token** → nombre `github-ateneo`. Cópialo: **es secreto** y solo se muestra una vez.

## 2. Cloudflare Turnstile (protección contra robots)

Turnstile evita que un programa recorra el verificador probando DNI. Es gratis.

1. Crea una cuenta en <https://dash.cloudflare.com/sign-up> (si no tienes una).
2. En el menú, entra a **Turnstile** → **Add widget**.
3. Datos:
   - **Widget name:** `ateneo`
   - **Hostnames:** `centroateneo.github.io` y `localhost`
   - **Widget mode:** *Managed*
4. Anota:
   - **Site key** (no es secreta).
   - **Secret key** (**secreta**).

## 3. Resend (correos de aviso)

Resend envía un correo a la empresa cuando llega un reclamo o una solicitud de cotización.

1. Crea una cuenta en <https://resend.com/signup> **con el correo de Grupo SS** que recibirá los avisos.
2. **API Keys** → **Create API key** → nombre `ateneo`, permiso *Sending access*. Cópiala: **es secreta**.

> Sin un dominio propio, Resend solo permite enviar correos **a la dirección con la que creaste la cuenta**.
> Es suficiente para recibir los avisos. Si más adelante compras un dominio, podremos enviar
> también una copia al consumidor.

## 4. Pegar los valores en GitHub

Abre <https://github.com/centroateneo/centroateneo.github.io/settings/secrets/actions>.

### Pestaña *Secrets* → **New repository secret**

| Nombre | Valor |
|---|---|
| `SUPABASE_ACCESS_TOKEN` | el token de acceso del paso 1.5 |
| `SUPABASE_PROJECT_REF` | el *Project ref* |
| `SUPABASE_DB_PASSWORD` | la contraseña de la base de datos |
| `SUPABASE_SERVICE_ROLE_KEY` | la clave `service_role` |
| `TURNSTILE_SECRET` | la *Secret key* de Turnstile |
| `RESEND_API_KEY` | la clave de Resend |

### Pestaña *Variables* → **New repository variable**

| Nombre | Valor |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | la *Project URL* |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | la clave `anon` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | la *Site key* de Turnstile |

Los secretos de Turnstile y Resend los copia el despliegue automático a las funciones de Supabase;
no tienes que pegarlos en Supabase.

## 5. Avisar

Cuando termines, escribe en el chat: **"Listo, cargué los secretos"**. No pegues ningún valor.

---

## 6. Crear el primer administrador (después del primer despliegue)

Se hace una sola vez, cuando el despliegue haya creado las tablas.

1. En Supabase: **Authentication** → **Users** → **Add user** → *Create new user*.
   Usa tu correo y una contraseña fuerte. Marca *Auto Confirm User*.
2. **SQL Editor** → *New query*, pega esto cambiando el correo y pulsa **Run**:

```sql
insert into public.admins (user_id, nombre)
select id, 'Director Académico' from auth.users where email = 'TU_CORREO@ejemplo.com';
```

3. Ya puedes entrar al panel en `https://centroateneo.github.io/admin/`.

## Si una clave se filtra

Si crees que alguien vio una clave secreta, genera una nueva en el servicio correspondiente,
reemplázala en GitHub (mismo nombre) y ejecuta de nuevo el despliegue desde la pestaña *Actions*.
