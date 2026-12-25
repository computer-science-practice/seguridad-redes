---
title: 'Topic 7. Demilitarised zones, bastions and zero trust'
description: Summary of Network Security topic 7 for revision.
sidebar:
  label: '7. Demilitarised zones, bastions and zero trust'
  order: 7
---

## Zones

- [[zonas-de-red|Segmenting]]: dividing into zones with a firewall between them. It slows down lateral movement.
- [[dmz|DMZ]]: servers seen from the Internet, separated from the inside too.
- [[dmz-de-tres-patas|Three legs]]: one firewall, cheap. [[dmz-con-dos-cortafuegos|Two firewalls]]: both have to be passed.
- [[matriz-de-zonas|Zone matrix]]: who may start what.
- [[de-la-dmz-hacia-dentro|From the DMZ inwards]], nothing or the minimum.
- [[dns-dividido|Split DNS]]: the internal names are not seen outside.

## More separation

- [[vlan|VLAN]]: several networks on one switch, with 802.1Q tags. [[la-vlan-no-filtra|It separates, it does not filter]].
- [[red-de-invitados|Guests]] and [[red-de-gestion|management]], each in its own zone.

## Bastions

- [[bastion|Bastion]]: exposed and prepared, with a single function.
- [[endurecer-un-equipo|Hardening]]: removing what is not needed, patches, just the right permissions and logs elsewhere.
- [[host-de-salto|Jump host]]: the only path for administering.

## Zero trust

- [[problema-del-perimetro|The castle]] fails when they are already inside, or when there is no inside.
- [[confianza-cero|Zero trust]]: always verify, least privilege, assume they have got in.
- [[decidir-cada-acceso|Decision]] and enforcement are separate.
- [[microsegmentacion|Microsegmentation]]: zones of a single computer.
- [[perimetro-y-confianza-cero|They live side by side]]: the move is made resource by resource.
