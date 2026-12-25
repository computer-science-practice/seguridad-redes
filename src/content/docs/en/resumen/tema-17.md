---
title: 'Topic 17. SSH'
description: Summary of Network Security topic 17 for revision.
sidebar:
  label: '17. SSH'
  order: 17
---

## Inside

- [[capas-de-ssh|Three layers]]: transport, authentication and connection.
- [[algoritmos-de-ssh|Algorithms]]: hybrid exchange and Ed25519 keys.

## The server

- [[clave-del-equipo|Host key]]. [[confiar-la-primera-vez|The first time]], compare the fingerprint.
- [[clave-que-cambia|If it changes]], ask before continuing.

## The person

- [[entrar-con-clave|With a key]], better than with a [[entrar-con-contrasena|password]].
- The private one, with a [[frase-de-paso|passphrase]] or on a [[llave-fisica-en-ssh|physical key]].
- [[agente-ssh|Agent]]: signs without giving the key. [[reenviar-el-agente|Do not forward it]]: better to [[salto-con-ssh|jump with -J]].

## Tunnels

- [[tunel-local|Local]] (-L), [[tunel-remoto|remote]] (-R) and [[tunel-dinamico|dynamic]] (-D).
- They are [[vigilar-los-tuneles|watched]] and switched off where not needed.

## Order

- [[limitar-una-clave|Limit]] the keys of automatic tasks; delete [[claves-olvidadas|forgotten]] ones.
- [[certificados-ssh|SSH certificates]]: they expire in hours.
- [[cerrar-el-servidor-ssh|Server]]: no root, no passwords and by groups. [[el-primer-valor-gana|The first value counts]].
- [[ssh-al-dia|Up to date]] and [[fuerza-bruta-en-ssh|not exposed]].
