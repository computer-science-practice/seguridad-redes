---
title: 'Tema 16. TLS'
description: Resumen del tema 16 de Seguridad en Redes para repasar.
sidebar:
  label: '16. TLS'
  order: 16
---

## Qué da

- [[que-da-tls|Confidencialidad, integridad y autenticidad]] del servidor.
- [[negociacion-de-tls|Negociación]]: saludos con Diffie-Hellman, certificado, firma y códigos de fin.
- [[tls-poscuantico|Intercambio híbrido]] ya por defecto en los navegadores.

## Versiones

- [[versiones-de-tls|Solo 1.3 y 1.2]].
- [[que-quito-tls13|TLS 1.3]] quitó lo débil y ahorra una vuelta.
- [[degradacion|Degradación]]: se evita no aceptando lo viejo.

## HTTPS siempre

- [[quitar-https|Quitar HTTPS]] no rompe TLS: lo evita. [[hsts|HSTS]] lo impide.
- [[cuidado-con-hsts|HSTS se sube poco a poco]]. Sin [[contenido-mixto|contenido mixto]].

## Rapidez

- [[reanudar-una-sesion|Reanudar]] con un tique. [[cero-rtt|0-RTT]]: se puede repetir.

## Límites

- [[lo-que-se-ve-con-tls|Se ven]] direcciones, tamaños, horas y nombre, salvo con [[ech|ECH]].
- [[donde-acaba-tls|Acaba donde acaba la conexión]].
- [[no-apagar-la-comprobacion|Nunca se apaga la comprobación]] del certificado.
- [[configurar-un-servidor-tls|Lista de un buen servidor]].
