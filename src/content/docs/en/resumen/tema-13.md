---
title: 'Topic 13. Authentication'
description: Summary of Network Security topic 13 for revision.
sidebar:
  label: '13. Authentication'
  order: 13
---

## Basics

- [[identificar-autenticar-autorizar|Identifying]], authenticating, authorising.
- [[factores-de-autenticacion|Factors]]: know, have, are. MFA: of different classes.

## Passwords

- [[adivinar-en-linea-o-sin-conexion|Online]] can be slowed down; offline cannot.
- [[guardar-contrasenas|Storing]]: with a [[sal|salt]] and a [[funciones-lentas|slow function]] (Argon2id).
- [[relleno-de-credenciales|Stuffing]]: stolen from another website. [[pulverizar-contrasenas|Spraying]]: one for all the accounts.
- [[buenas-normas-de-contrasenas|Rules]]: long, with no fixed expiry, rejecting leaked ones. With a [[gestor-de-contrasenas|manager]].

## Second factor

- [[codigos-totp|TOTP]]: HMAC of the secret and the time. It [[debilidad-de-los-codigos|can be asked for by deceit]].
- [[passkeys|Passkeys]]: signature with the name of the site. They resist phishing.
- [[recuperar-una-cuenta|Recovery]]: as strong as logging in.

## On the network

- [[desafio-y-respuesta|Challenge and response]]: the secret does not travel.
- [[kerberos|Kerberos]]: key centre, TGT and [[tique-de-kerberos|tickets]]. [[radius|RADIUS]]: for Wi-Fi and VPNs.
- [[portal-cautivo|Captive portal]]: it controls, it does not encrypt.

## On the web

- [[inicio-de-sesion-unico|SSO]]: SAML and OpenID Connect. [[oauth|OAuth]]: permissions, not identity.
- [[sesion-web|Session cookie]]: whoever steals it gets in.
- [[altas-y-bajas|Accounts closed]] the same day; permissions by role.
