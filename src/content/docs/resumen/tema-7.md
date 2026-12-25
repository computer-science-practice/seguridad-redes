---
title: 'Tema 7. Zonas desmilitarizadas, bastiones y confianza cero'
description: Resumen del tema 7 de Seguridad en Redes para repasar.
sidebar:
  label: '7. Zonas desmilitarizadas, bastiones y confianza cero'
  order: 7
---

## Zonas

- [[zonas-de-red|Segmentar]]: repartir en zonas con un cortafuegos entre ellas. Frena el movimiento lateral.
- [[dmz|DMZ]]: servidores que se ven desde Internet, separados también de lo de dentro.
- [[dmz-de-tres-patas|Tres patas]]: un cortafuegos, barato. [[dmz-con-dos-cortafuegos|Dos cortafuegos]]: hay que pasar ambos.
- [[matriz-de-zonas|Matriz de zonas]]: quién puede empezar qué.
- [[de-la-dmz-hacia-dentro|De la DMZ hacia dentro]], nada o lo mínimo.
- [[dns-dividido|DNS dividido]]: los nombres internos no se ven fuera.

## Más separación

- [[vlan|VLAN]]: varias redes en un switch, con etiquetas 802.1Q. [[la-vlan-no-filtra|Separa, no filtra]].
- [[red-de-invitados|Invitados]] y [[red-de-gestion|gestión]], cada una en su zona.

## Bastiones

- [[bastion|Bastión]]: expuesto y preparado, con una sola función.
- [[endurecer-un-equipo|Endurecer]]: quitar lo que sobra, parches, permisos justos y registros fuera.
- [[host-de-salto|Equipo de salto]]: único camino para administrar.

## Confianza cero

- [[problema-del-perimetro|El castillo]] falla cuando ya están dentro, o cuando no hay dentro.
- [[confianza-cero|Confianza cero]]: verificar siempre, mínimo privilegio, dar por hecho que han entrado.
- [[decidir-cada-acceso|Decisión]] y aplicación van separadas.
- [[microsegmentacion|Microsegmentación]]: zonas de un solo equipo.
- [[perimetro-y-confianza-cero|Conviven]]: se pasa recurso a recurso.
