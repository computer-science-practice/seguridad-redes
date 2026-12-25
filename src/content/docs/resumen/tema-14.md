---
title: 'Tema 14. Wi-Fi: de WEP a WPA3'
description: Resumen del tema 14 de Seguridad en Redes para repasar.
sidebar:
  label: '14. Wi-Fi: de WEP a WPA3'
  order: 14
---

## No protege

- [[aire-compartido|La radio]] la recibe cualquiera que esté cerca.
- [[ocultar-el-nombre|Ocultar el nombre]] y [[filtrar-por-mac|filtrar por MAC]] no sirven.

## WEP, roto

- [[wep|RC4]] con un IV de 24 bits: [[iv-repetido|se repite]].
- [[clave-de-wep|La clave se saca en minutos]], sea la que sea.
- [[integridad-de-wep|CRC sin clave]]: se puede cambiar el mensaje.

## WPA2

- [[wpa2|AES con CCMP]]. [[wpa-y-tkip|TKIP]], retirado.
- [[apreton-de-cuatro-pasos|Apretón de cuatro pasos]]: grabado, permite [[adivinar-la-clave-de-wpa2|probar contraseñas en casa]].
- [[krack|KRACK]]: se actualiza. [[wps|WPS]]: se apaga.

## WPA3

- [[sae|SAE]]: no se puede probar con lo grabado; secreto hacia adelante.
- [[tramas-de-gestion|Tramas de gestión]] protegidas.
- [[wifi-abierta-cifrada|Enhanced Open]]: cifra sin contraseña, sin decir de quién es.

## Empresa

- [[wifi-de-empresa|802.1X y RADIUS]]: una cuenta por persona. [[eap|EAP-TLS]], con certificados.
- [[comprobar-el-certificado-de-la-wifi|Comprobar el certificado]] del servidor.
- [[punto-de-acceso-falso|Gemelo malvado]]: copia el nombre. [[punto-no-autorizado|Punto no autorizado]]: enchufado dentro.
