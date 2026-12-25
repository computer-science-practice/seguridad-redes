---
title: 'Topic 9. Suricata rules'
description: Summary of Network Security topic 9 for revision.
sidebar:
  label: '9. Suricata rules'
  order: 9
---

## The rule

- [[partes-de-una-regla-de-suricata|Parts]]: action, header and options.
- [[cabecera-de-suricata|Header]]: protocol, source, port, `->`, destination, port. With `http`, any port.
- [[home-net|HOME_NET]]: your own network.
- [[identificar-una-regla|Identifying]]: `msg`, `sid`, `rev`.

## Looking for

- [[content|content]]: exact text; `nocase`, `!`, `|0d 0a|`. Several: all of them.
- [[posicion-de-un-content|Position]]: `offset` and `depth` from the start; `distance` and `within` from the previous one.
- [[buferes-de-suricata|Buffers]]: they are named before the `content`. [[regla-de-dns-y-tls|DNS and TLS]] show names.
- [[pcre|pcre]]: regular expression, with a `content` next to it.
- [[flow|flow]]: established and in which direction. [[flags-e-itype|flags, itype, dsize]]: headers.
- [[flowbits|flowbits]]: one rule marks and another looks it up.

## Counting

- [[threshold|threshold]]: `threshold`, every N; `limit`, the first N; `both`, one on reaching N.
- [[detection-filter|detection_filter]]: all of them from N + 1.

## Using them

- [[acciones-de-suricata|Actions]]: `alert`, `drop`, `reject`, `pass`. [[orden-de-las-acciones|Order]]: pass, drop, reject, alert.
- [[conjuntos-de-reglas|Rule sets]] with `suricata-update`; alerts in [[eve-json|eve.json]].
- [[probar-una-regla|Testing]] with an attack and with normal traffic.
- [[buena-regla|Good rule]]: it looks for what the attack cannot change.
