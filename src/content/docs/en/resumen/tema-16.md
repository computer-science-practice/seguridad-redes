---
title: 'Topic 16. TLS'
description: Summary of Network Security topic 16 for revision.
sidebar:
  label: '16. TLS'
  order: 16
---

## What it gives

- [[que-da-tls|Confidentiality, integrity and authenticity]] of the server.
- [[negociacion-de-tls|Negotiation]]: hellos with Diffie-Hellman, certificate, signature and finishing codes.
- [[tls-poscuantico|Hybrid exchange]] already the default in browsers.

## Versions

- [[versiones-de-tls|Only 1.3 and 1.2]].
- [[que-quito-tls13|TLS 1.3]] removed what was weak and saves a round trip.
- [[degradacion|Downgrading]]: prevented by not accepting the old.

## Always HTTPS

- [[quitar-https|Removing HTTPS]] does not break TLS: it avoids it. [[hsts|HSTS]] prevents it.
- [[cuidado-con-hsts|HSTS is raised little by little]]. No [[contenido-mixto|mixed content]].

## Speed

- [[reanudar-una-sesion|Resuming]] with a ticket. [[cero-rtt|0-RTT]]: it can be replayed.

## Limits

- Addresses, sizes, times and name [[lo-que-se-ve-con-tls|can be seen]], except with [[ech|ECH]].
- It [[donde-acaba-tls|ends where the connection ends]].
- The certificate check is [[no-apagar-la-comprobacion|never switched off]].
- [[configurar-un-servidor-tls|List for a good server]].
