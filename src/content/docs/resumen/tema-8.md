---
title: 'Tema 8. Detección de intrusos'
description: Resumen del tema 8 de Seguridad en Redes para repasar.
sidebar:
  label: '8. Detección de intrusos'
  order: 8
---

## Sensores

- [[ids|IDS]]: vigila y avisa. [[ips|IPS]]: está en medio y además corta.
- [[ids-de-red|De red]]: muchos equipos con un sensor, pero no ve lo cifrado. [[ids-de-equipo|De equipo]]: ve lo de dentro, pero hay que instalarlo en todos.
- [[donde-poner-el-sensor|Sitio]]: primero la DMZ, después la red interna. Con una [[copia-del-trafico|copia del tráfico]].
- [[si-el-ips-se-cae|Si se cae el IPS]]: abierto (sigue) o cerrado (para).
- [[vigilar-los-ficheros|Integridad de ficheros]]: comparar resúmenes.

## Cómo detecta

- [[deteccion-por-firmas|Firmas]]: lo conocido, con pocos errores.
- [[deteccion-por-anomalias|Anomalías]]: lo que se sale de lo normal; ve lo nuevo y se equivoca más.
- [[deteccion-por-especificacion|Especificación]]: lo que no está permitido.

## Medir

- [[aciertos-y-errores-de-un-ids|Falso positivo]]: falsa alarma. Falso negativo: ataque no visto.
- [[tasas-de-deteccion|Detección]]: VP / (VP + FN). Falsas alarmas: FP / (FP + VN).
- [[precision-de-las-alertas|Precisión]]: VP / (VP + FP). Baja mucho si los ataques son raros: [[tasa-base|tasa base]].
- Demasiadas alarmas cansan ([[fatiga-de-alertas|fatiga]]): hay que [[afinar-un-ids|afinar]].

## Más

- [[evadir-un-ids|Evasión]]: trozos, disfraces y paciencia. [[vigilar-lo-cifrado|Lo cifrado]] deja pistas.
- [[honeypot|Señuelo]] y [[honeytoken|dato trampa]]: nadie debería tocarlos. [[interaccion-de-un-honeypot|Interacción]] baja o alta.
- [[escaner-de-vulnerabilidades|Escáner]]: busca agujeros, no atacantes.
- [[deteccion-distribuida|Distribuida]]: juntar lo que ve cada sensor.
