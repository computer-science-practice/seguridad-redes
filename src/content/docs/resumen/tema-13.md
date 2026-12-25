---
title: 'Tema 13. Autenticación'
description: Resumen del tema 13 de Seguridad en Redes para repasar.
sidebar:
  label: '13. Autenticación'
  order: 13
---

## Bases

- [[identificar-autenticar-autorizar|Identificarse]], autenticarse, autorizar.
- [[factores-de-autenticacion|Factores]]: sabes, tienes, eres. MFA: de clases distintas.

## Contraseñas

- [[adivinar-en-linea-o-sin-conexion|En línea]] se frena; sin conexión, no.
- [[guardar-contrasenas|Guardar]]: con [[sal|sal]] y una [[funciones-lentas|función lenta]] (Argon2id).
- [[relleno-de-credenciales|Relleno]]: robadas en otra web. [[pulverizar-contrasenas|Pulverización]]: una para todas las cuentas.
- [[buenas-normas-de-contrasenas|Normas]]: largas, sin caducidad fija, rechazando las filtradas. Con [[gestor-de-contrasenas|gestor]].

## Segundo factor

- [[codigos-totp|TOTP]]: HMAC del secreto y la hora. [[debilidad-de-los-codigos|Se puede pedir por engaño]].
- [[passkeys|Passkeys]]: firma con el nombre del sitio. Resisten el phishing.
- [[recuperar-una-cuenta|Recuperación]]: tan fuerte como la entrada.

## En la red

- [[desafio-y-respuesta|Desafío y respuesta]]: el secreto no viaja.
- [[kerberos|Kerberos]]: centro de claves, TGT y [[tique-de-kerberos|tiques]]. [[radius|RADIUS]]: para Wi-Fi y VPN.
- [[portal-cautivo|Portal cautivo]]: controla, no cifra.

## En la web

- [[inicio-de-sesion-unico|SSO]]: SAML y OpenID Connect. [[oauth|OAuth]]: permisos, no identidad.
- [[sesion-web|Cookie de sesión]]: quien la roba entra.
- [[altas-y-bajas|Bajas]] el mismo día; permisos por papeles.
