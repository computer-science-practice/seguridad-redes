---
title: 'Topic 2. Attacks on TCP/IP networks'
description: Summary of Network Security topic 2 for revision.
sidebar:
  label: '2. Attacks on TCP/IP networks'
  order: 2
---

## Looking

- The basic protocols [[protocolos-sin-autenticacion|do not check who is speaking]].
- [[reconocimiento-pasivo|Passive]] reconnaissance: without touching the network, not detected. [[reconocimiento-activo|Active]]: it leaves a trail.
- [[barrido-de-red|Sweep]]: which computers there are. [[escaneo-de-puertos|Scan]]: which ports. SYN-ACK, open; RST, closed; nothing, filtered.
- [[identificar-el-servicio|Fingerprinting]]: program and version, to look up its CVEs.
- [[detectar-un-escaneo|It is detected]] by many ports or many computers from the same source.

## Listening

- [[analizador-de-trafico|Traffic analyser]]: it keeps what passes through the card.
- [[escuchar-en-un-switch|With a switch]] little is seen, unless its [[inundacion-mac|MAC table is filled up]].

## Impersonating

- [[arp|ARP]]: from IP to MAC, without checking. [[suplantacion-arp|Spoofing it]] makes the attacker a [[intermediario|man in the middle]]. Clue: two IPs with the same MAC.
- [[dhcp-falso|Rogue DHCP]]: it says the router or the DNS server is itself.
- [[defensas-en-el-switch|Defences]]: DHCP snooping and ARP inspection.
- [[envenenamiento-dns|Poisoning the DNS cache]]: a false answer is kept. [[dnssec|DNSSEC]] signs; [[dns-cifrado|encrypted DNS]] hides.
- [[suplantacion-ip|IP spoofing]]: the answers do not come back to the attacker. It is stopped with [[filtrado-de-origen|source filtering]].

## TCP

- [[numeros-de-secuencia-al-azar|Sequence numbers]] that cannot be predicted.
- Whoever sees the traffic can [[cortar-una-conexion|cut the connection]] with an RST or [[secuestro-de-sesion|slip data in]].

## Underlying defence

- [[cifrar-de-extremo-a-extremo|Encrypting and authenticating end to end]]. It does not prevent the communication from being cut.
