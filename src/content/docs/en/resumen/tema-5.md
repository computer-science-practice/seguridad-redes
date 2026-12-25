---
title: 'Topic 5. Firewalls'
description: Summary of Network Security topic 5 for revision.
sidebar:
  label: '5. Firewalls'
  order: 5
---

## Rules

- [[cortafuegos|Firewall]]: in the passage between two networks, it decides what gets through. Everything has to pass through it.
- [[politica-por-defecto|By default]], deny.
- [[filtrado-de-paquetes|Packet filtering]]: it looks at the headers, packet by packet.
- [[tabla-de-reglas|The first one that matches decides]]. A particular one behind a general one is [[regla-tapada|shadowed]].
- [[descartar-o-rechazar|Drop]]: in silence. Reject: answering no.

## State

- With no memory, [[el-problema-de-la-vuelta|the answers]] force you to open too much.
- [[filtrado-con-estado|Stateful]]: it remembers who started, and the way back takes care of itself. It is noted in the [[tabla-de-estados|state table]].

## Proxies

- [[proxy-de-aplicacion|Application]]: it understands the protocol. [[pasarela-de-circuito|Circuit]]: it only copies bytes (SOCKS).
- [[proxy-inverso|Reverse]]: in front of the servers. With a filter for web attacks, WAF.

## More

- [[cortafuegos-de-nueva-generacion|Next generation]]: application, user and content. With [[inspeccion-de-tls|TLS inspection]], encrypted traffic too.
- [[cortafuegos-del-equipo|Host firewall]]: it also protects from those inside.
- [[filtrar-la-salida|Filtering outbound traffic]] cuts command and control and data theft.
- It [[lo-que-no-para-un-cortafuegos|does not stop]] what does not pass through it or what is allowed.
- [[revisar-las-reglas|Reviewing]]: what each rule is for and until when.
