---
title: 'Tema 5. Cortafuegos'
description: Resumen del tema 5 de Seguridad en Redes para repasar.
sidebar:
  label: '5. Cortafuegos'
  order: 5
---

## Reglas

- [[cortafuegos|Cortafuegos]]: en el paso entre dos redes, decide qué pasa. Todo tiene que pasar por él.
- [[politica-por-defecto|Por defecto]], denegar.
- [[filtrado-de-paquetes|Filtrado de paquetes]]: mira las cabeceras, paquete a paquete.
- [[tabla-de-reglas|Decide la primera que cuadra]]. Una particular detrás de una general queda [[regla-tapada|tapada]].
- [[descartar-o-rechazar|Descartar]]: en silencio. Rechazar: contestando que no.

## Estado

- Sin memoria, [[el-problema-de-la-vuelta|las respuestas]] obligan a abrir de más.
- [[filtrado-con-estado|Con estado]]: se recuerda quién empezó, y la vuelta va sola. Se apunta en la [[tabla-de-estados|tabla de estados]].

## Proxies

- [[proxy-de-aplicacion|De aplicación]]: entiende el protocolo. [[pasarela-de-circuito|De circuito]]: solo copia bytes (SOCKS).
- [[proxy-inverso|Inverso]]: delante de los servidores. Con filtro de ataques web, WAF.

## Más

- [[cortafuegos-de-nueva-generacion|Nueva generación]]: aplicación, usuario y contenido. Con [[inspeccion-de-tls|inspección de TLS]], también lo cifrado.
- [[cortafuegos-del-equipo|Del equipo]]: protege también de los de dentro.
- [[filtrar-la-salida|Filtrar la salida]] corta el mando y control y el robo de datos.
- [[lo-que-no-para-un-cortafuegos|No para]] lo que no pasa por él ni lo que está permitido.
- [[revisar-las-reglas|Revisar]]: para qué está cada regla y hasta cuándo.
