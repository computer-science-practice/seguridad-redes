---
title: 'Tema 9. Reglas de Suricata'
description: Resumen del tema 9 de Seguridad en Redes para repasar.
sidebar:
  label: '9. Reglas de Suricata'
  order: 9
---

## La regla

- [[partes-de-una-regla-de-suricata|Partes]]: acción, cabecera y opciones.
- [[cabecera-de-suricata|Cabecera]]: protocolo, origen, puerto, `->`, destino, puerto. Con `http`, cualquier puerto.
- [[home-net|HOME_NET]]: la red propia.
- [[identificar-una-regla|Identificar]]: `msg`, `sid`, `rev`.

## Buscar

- [[content|content]]: texto exacto; `nocase`, `!`, `|0d 0a|`. Varios: todos.
- [[posicion-de-un-content|Posición]]: `offset` y `depth` desde el principio; `distance` y `within` desde el anterior.
- [[buferes-de-suricata|Búferes]]: se nombran antes del `content`. [[regla-de-dns-y-tls|DNS y TLS]] enseñan nombres.
- [[pcre|pcre]]: expresión regular, con un `content` al lado.
- [[flow|flow]]: establecida y en qué sentido. [[flags-e-itype|flags, itype, dsize]]: cabeceras.
- [[flowbits|flowbits]]: una regla marca y otra consulta.

## Contar

- [[threshold|threshold]]: `threshold`, cada N; `limit`, las N primeras; `both`, una al llegar a N.
- [[detection-filter|detection_filter]]: todas a partir de la N + 1.

## Usarlas

- [[acciones-de-suricata|Acciones]]: `alert`, `drop`, `reject`, `pass`. [[orden-de-las-acciones|Orden]]: pass, drop, reject, alert.
- [[conjuntos-de-reglas|Conjuntos]] con `suricata-update`; avisos en [[eve-json|eve.json]].
- [[probar-una-regla|Probar]] con ataque y con tráfico normal.
- [[buena-regla|Buena regla]]: busca lo que el ataque no puede cambiar.
