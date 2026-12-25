---
title: 'Topic 3. Denial of service'
description: Summary of Network Security topic 3 for revision.
sidebar:
  label: '3. Denial of service'
  order: 3
---

## What it is

- [[denegacion-de-servicio|Denial of service]]: making the service stop working. It attacks availability.
- It [[agotar-un-recurso|exhausts a resource]]: the line, the memory or the processor. One is enough.
- [[paquetes-malformados|Malformed packets]]: a bug in the program; fixed with a patch.
- [[denegacion-distribuida|Distributed]] (DDoS): thousands of computers, almost always a [[botnet|botnet]] that obeys a [[mando-y-control|command and control]] system.

## Ways

- [[inundacion-syn|SYN flood]]: half-open connections that fill the list. It [[cuantos-syn-bastan|takes]] slots / seconds they are kept.
- [[reflexion|Reflection]]: asking others with the victim's address. [[amplificacion|Amplification]]: answer / question.
- [[que-sirve-de-amplificador|Amplifier]]: UDP, long answer and it answers anyone.
- [[ataque-a-la-aplicacion|On the application]]: valid but expensive requests. [[conexiones-lentas|Slow connections]]: requests that never end.

## Defences

- [[detectar-una-denegacion|Detecting]]: comparing with what is normal. Watch out for the [[avalancha-legitima|legitimate rush]].
- [[cookies-syn|SYN cookies]]: noting nothing down until the third step.
- [[limitar-el-ritmo|Rate limiting]], with a token bucket.
- [[parar-antes-de-la-linea|Stopping it before the line]]: scrubbing centre or distribution network. [[agujero-negro|Black hole]], last of all.
- [[no-ser-parte-del-ataque|Not being part of it]]: closed DNS server, source filtering, no factory passwords.
