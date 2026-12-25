---
title: 'Tema 6. Reglas de filtrado con iptables'
description: Resumen del tema 6 de Seguridad en Redes para repasar.
sidebar:
  label: '6. Reglas de filtrado con iptables'
  order: 6
---

## Dónde

- [[tabla-filter-y-nat|Tablas]]: filter decide; nat cambia direcciones.
- [[cadenas|INPUT]]: para el cortafuegos. OUTPUT: creado por él. FORWARD: lo atraviesa.

## Reglas

- [[anatomia-de-una-regla|Regla]]: cadena, condiciones (todas) y acción.
- [[condiciones-de-iptables|Condiciones]]: `-s -d -i -o -p --sport --dport`; `!` niega.
- [[acciones-de-iptables|Acciones]]: ACCEPT, DROP, REJECT. LOG apunta y sigue.
- [[politica-de-una-cadena|Política]] con `-P`: ACCEPT o DROP.
- [[ordenes-de-iptables|Órdenes]]: `-A` al final, `-I` al principio o en un puesto, `-D` borra, `-F` vacía.

## Estado

- [[estados-de-conntrack|NEW, ESTABLISHED, RELATED, INVALID]].
- La [[regla-de-la-vuelta|primera regla]] acepta ESTABLISHED,RELATED.

## Más

- [[cadenas-propias|Cadenas propias]]: si no deciden, se vuelve a la que llamó.
- [[limitar-con-iptables|limit]]: para no llenar el registro.
- [[nat-con-iptables|DNAT]] en PREROUTING cambia el destino; SNAT en POSTROUTING, el origen. FORWARD va en medio y ve las direcciones de dentro.
- [[spoofing-en-el-borde|En el borde]], tirar lo que llega de fuera con origen de dentro.

## Cuidado

- [[no-quedarse-fuera|Permítete antes de cerrar]].
- [[guardar-las-reglas|Guardar]]: se pierden al reiniciar.
- [[ipv6-aparte|IPv6]] va aparte. [[nftables|nftables]] es el sucesor.
