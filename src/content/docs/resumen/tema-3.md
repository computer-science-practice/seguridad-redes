---
title: 'Tema 3. Denegación de servicio'
description: Resumen del tema 3 de Seguridad en Redes para repasar.
sidebar:
  label: '3. Denegación de servicio'
  order: 3
---

## Qué es

- [[denegacion-de-servicio|Denegación de servicio]]: que el servicio deje de funcionar. Ataca la disponibilidad.
- [[agotar-un-recurso|Agota un recurso]]: la línea, la memoria o el procesador. Con uno basta.
- [[paquetes-malformados|Paquetes malformados]]: un fallo del programa; se arregla con un parche.
- [[denegacion-distribuida|Distribuida]] (DDoS): miles de equipos, casi siempre una [[botnet|botnet]] que obedece a un [[mando-y-control|mando y control]].

## Maneras

- [[inundacion-syn|Inundación SYN]]: conexiones a medias que llenan la lista. [[cuantos-syn-bastan|Bastan]] huecos / segundos que se guardan.
- [[reflexion|Reflexión]]: preguntar a otros con la dirección de la víctima. [[amplificacion|Amplificación]]: respuesta / pregunta.
- [[que-sirve-de-amplificador|Amplificador]]: UDP, respuesta larga y que conteste a cualquiera.
- [[ataque-a-la-aplicacion|A la aplicación]]: peticiones válidas, pero caras. [[conexiones-lentas|Conexiones lentas]]: peticiones que no acaban.

## Defensas

- [[detectar-una-denegacion|Detectar]]: comparar con lo normal. Ojo con la [[avalancha-legitima|avalancha legítima]].
- [[cookies-syn|Cookies SYN]]: no apuntar nada hasta el tercer paso.
- [[limitar-el-ritmo|Limitar el ritmo]], con un cubo de fichas.
- [[parar-antes-de-la-linea|Parar antes de la línea]]: centro de limpieza o red de distribución. [[agujero-negro|Agujero negro]], lo último.
- [[no-ser-parte-del-ataque|No ser parte]]: DNS cerrado, filtrado de origen, sin contraseñas de fábrica.
