---
title: 'Topic 10. Logs, SIEM and incident response'
description: Summary of Network Security topic 10 for revision.
sidebar:
  label: '10. Logs, SIEM and incident response'
  order: 10
---

## Logs

- [[que-registrar|Log]] logins, changes, denials and alerts; never passwords or health data.
- [[hora-sincronizada|On time]] (NTP, UTC) and in a [[registro-central|central log]].
- [[cuanto-guardar|Keep]] for a decided period, not for ever.

## SIEM

- [[siem|SIEM]]: common format, it relates and raises alerts.
- [[correlacion|Correlating]]: joining events that say nothing on their own.
- [[indicador-de-compromiso|IoC]]: a piece of data that gives it away, expires soon. [[tacticas-y-tecnicas|Tactics and techniques]]: the way of working.
- [[buscar-amenazas|Threat hunting]]: going to look without waiting for the alert.

## Incident

- [[fases-de-la-respuesta|Phases]]: preparation, detection and analysis, containment, eradication, recovery, lessons.
- [[contener|Contain]]: isolate without destroying. [[no-apagar|Do not switch off]].
- [[orden-de-volatilidad|Evidence]]: memory, disk, logs, backups. With a [[cadena-de-custodia|chain of custody]].
- [[erradicar-y-recuperar|Recover]]: reinstall, patches, new keys and a backup older than the entry.
- [[rpo-y-rto|RPO]]: data that can be lost. RTO: time until working again.

## Notifications

- [[avisar-de-una-brecha|GDPR]]: 72 hours to the authority; to those affected if the risk is high.
- [[avisos-de-nis2|NIS2]]: 24 hours, 72 hours and one month.
- [[a-quien-pedir-ayuda|Help]]: INCIBE-CERT and CCN-CERT.
