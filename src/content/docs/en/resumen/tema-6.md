---
title: 'Topic 6. Filtering rules with iptables'
description: Summary of Network Security topic 6 for revision.
sidebar:
  label: '6. Filtering rules with iptables'
  order: 6
---

## Where

- [[tabla-filter-y-nat|Tables]]: filter decides; nat changes addresses.
- [[cadenas|INPUT]]: for the firewall. OUTPUT: created by it. FORWARD: crosses it.

## Rules

- [[anatomia-de-una-regla|Rule]]: chain, conditions (all of them) and action.
- [[condiciones-de-iptables|Conditions]]: `-s -d -i -o -p --sport --dport`; `!` negates.
- [[acciones-de-iptables|Actions]]: ACCEPT, DROP, REJECT. LOG notes it down and carries on.
- [[politica-de-una-cadena|Policy]] with `-P`: ACCEPT or DROP.
- [[ordenes-de-iptables|Commands]]: `-A` at the end, `-I` at the start or at a position, `-D` deletes, `-F` empties.

## State

- [[estados-de-conntrack|NEW, ESTABLISHED, RELATED, INVALID]].
- The [[regla-de-la-vuelta|first rule]] accepts ESTABLISHED,RELATED.

## More

- [[cadenas-propias|User-defined chains]]: if they do not decide, it goes back to the one that called.
- [[limitar-con-iptables|limit]]: so as not to fill the log.
- [[nat-con-iptables|DNAT]] in PREROUTING changes the destination; SNAT in POSTROUTING, the source. FORWARD comes in between and sees the inside addresses.
- [[spoofing-en-el-borde|At the border]], throw away what arrives from outside with an inside source.

## Beware

- [[no-quedarse-fuera|Allow yourself in before closing]].
- [[guardar-las-reglas|Save]]: they are lost on restarting.
- [[ipv6-aparte|IPv6]] goes separately. [[nftables|nftables]] is the successor.
