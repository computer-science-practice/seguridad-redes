---
title: 'Tema 18. Correo seguro'
description: Resumen del tema 18 de Seguridad en Redes para repasar.
sidebar:
  label: '18. Correo seguro'
  order: 18
---

## El problema

- [[correo-sin-autenticar|SMTP no comprueba]] el remitente. Hay [[dos-remitentes|dos]]: el del sobre y el del campo De.

## Las tres comprobaciones

- [[spf|SPF]]: qué IP pueden enviar. [[limites-de-spf|Falla]] con los reenvíos.
- [[dkim|DKIM]]: firma del dominio. [[limites-de-dkim|Cualquiera]] puede firmar con el suyo.
- [[dmarc|DMARC]]: que uno de los dos pase y [[alineacion|coincida]] con el campo De.
- [[desplegar-dmarc|Por pasos]]: `none`, `quarantine`, `reject`.
- [[lo-que-no-para-dmarc|No para]] dominios parecidos ni cuentas robadas.

## Entre servidores

- [[tls-entre-servidores|STARTTLS]] de buena voluntad. [[mta-sts|MTA-STS]] y [[dane|DANE]] lo exigen.
- [[correo-en-cada-tramo|Cada servidor]] ve el mensaje.

## De extremo a extremo

- [[s-mime|S/MIME]]: certificados. [[openpgp|OpenPGP]]: claves propias.
- [[lo-que-no-tapa-el-cifrado-de-correo|A la vista]]: quién, a quién, cuándo y a menudo el asunto.

## En la clínica

- [[filtro-de-correo|Filtro]] de entrada, [[no-ser-un-repetidor|sin repetidor abierto]] y [[buzones-protegidos|buzones]] con segundo factor.
