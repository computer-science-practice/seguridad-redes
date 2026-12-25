---
title: 'Topic 14. Wi-Fi: from WEP to WPA3'
description: Summary of Network Security topic 14 for revision.
sidebar:
  label: '14. Wi-Fi: from WEP to WPA3'
  order: 14
---

## Does not protect

- [[aire-compartido|Radio]] is received by anyone nearby.
- [[ocultar-el-nombre|Hiding the name]] and [[filtrar-por-mac|filtering by MAC]] are no use.

## WEP, broken

- [[wep|RC4]] with a 24-bit IV: [[iv-repetido|it repeats]].
- [[clave-de-wep|The key is obtained in minutes]], whatever it is.
- [[integridad-de-wep|CRC without a key]]: the message can be changed.

## WPA2

- [[wpa2|AES with CCMP]]. [[wpa-y-tkip|TKIP]], withdrawn.
- [[apreton-de-cuatro-pasos|Four-way handshake]]: recorded, it allows [[adivinar-la-clave-de-wpa2|trying passwords at home]].
- [[krack|KRACK]]: update. [[wps|WPS]]: switch off.

## WPA3

- [[sae|SAE]]: no trying with what was recorded; forward secrecy.
- Protected [[tramas-de-gestion|management frames]].
- [[wifi-abierta-cifrada|Enhanced Open]]: encrypts without a password, without saying whose it is.

## Enterprise

- [[wifi-de-empresa|802.1X and RADIUS]]: one account per person. [[eap|EAP-TLS]], with certificates.
- [[comprobar-el-certificado-de-la-wifi|Checking the server's certificate]].
- [[punto-de-acceso-falso|Evil twin]]: copies the name. [[punto-no-autorizado|Rogue access point]]: plugged in inside.
