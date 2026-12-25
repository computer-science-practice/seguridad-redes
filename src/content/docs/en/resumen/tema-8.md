---
title: 'Topic 8. Intrusion detection'
description: Summary of Network Security topic 8 for revision.
sidebar:
  label: '8. Intrusion detection'
  order: 8
---

## Sensors

- [[ids|IDS]]: watches and raises alerts. [[ips|IPS]]: is in the middle and cuts off as well.
- [[ids-de-red|Network]]: many computers with one sensor, but it does not see what is encrypted. [[ids-de-equipo|Host]]: it sees what is inside, but has to be installed on all of them.
- [[donde-poner-el-sensor|Place]]: first the DMZ, then the internal network. With a [[copia-del-trafico|copy of the traffic]].
- [[si-el-ips-se-cae|If the IPS goes down]]: open (carries on) or closed (stops).
- [[vigilar-los-ficheros|File integrity]]: comparing hashes.

## How it detects

- [[deteccion-por-firmas|Signatures]]: what is known, with few mistakes.
- [[deteccion-por-anomalias|Anomalies]]: what is out of the ordinary; it sees what is new and makes more mistakes.
- [[deteccion-por-especificacion|Specification]]: what is not allowed.

## Measuring

- [[aciertos-y-errores-de-un-ids|False positive]]: false alarm. False negative: attack not seen.
- [[tasas-de-deteccion|Detection]]: TP / (TP + FN). False alarms: FP / (FP + TN).
- [[precision-de-las-alertas|Precision]]: TP / (TP + FP). It drops a lot if attacks are rare: [[tasa-base|base rate]].
- Too many alarms are tiring ([[fatiga-de-alertas|fatigue]]): it has to be [[afinar-un-ids|tuned]].

## More

- [[evadir-un-ids|Evasion]]: pieces, disguises and patience. [[vigilar-lo-cifrado|What is encrypted]] leaves clues.
- [[honeypot|Honeypot]] and [[honeytoken|honeytoken]]: nobody should touch them. Low or high [[interaccion-de-un-honeypot|interaction]].
- [[escaner-de-vulnerabilidades|Scanner]]: it looks for holes, not attackers.
- [[deteccion-distribuida|Distributed]]: putting together what each sensor sees.
