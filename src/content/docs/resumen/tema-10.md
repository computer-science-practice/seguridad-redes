---
title: 'Tema 10. Registros, SIEM y respuesta a incidentes'
description: Resumen del tema 10 de Seguridad en Redes para repasar.
sidebar:
  label: '10. Registros, SIEM y respuesta a incidentes'
  order: 10
---

## Registros

- [[que-registrar|Apuntar]] entradas, cambios, denegaciones y avisos; nunca contraseñas ni datos de salud.
- [[hora-sincronizada|En hora]] (NTP, UTC) y en un [[registro-central|registro central]].
- [[cuanto-guardar|Guardar]] un plazo decidido, no para siempre.

## SIEM

- [[siem|SIEM]]: formato común, relaciona y avisa.
- [[correlacion|Correlacionar]]: unir sucesos que solos no dicen nada.
- [[indicador-de-compromiso|IoC]]: dato que delata, caduca pronto. [[tacticas-y-tecnicas|Tácticas y técnicas]]: la forma de trabajar.
- [[buscar-amenazas|Buscar amenazas]]: ir a mirar sin esperar al aviso.

## Incidente

- [[fases-de-la-respuesta|Fases]]: preparación, detección y análisis, contención, erradicación, recuperación, lecciones.
- [[contener|Contener]]: aislar sin destruir. [[no-apagar|No apagar]].
- [[orden-de-volatilidad|Pruebas]]: memoria, disco, registros, copias. Con [[cadena-de-custodia|cadena de custodia]].
- [[erradicar-y-recuperar|Recuperar]]: reinstalar, parches, claves nuevas y copia anterior a la entrada.
- [[rpo-y-rto|RPO]]: datos que se pueden perder. RTO: tiempo hasta volver.

## Avisos

- [[avisar-de-una-brecha|RGPD]]: 72 horas a la autoridad; a los afectados si el riesgo es alto.
- [[avisos-de-nis2|NIS2]]: 24 horas, 72 horas y un mes.
- [[a-quien-pedir-ayuda|Ayuda]]: INCIBE-CERT y CCN-CERT.
