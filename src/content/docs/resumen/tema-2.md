---
title: 'Tema 2. Ataques a las redes TCP/IP'
description: Resumen del tema 2 de Seguridad en Redes para repasar.
sidebar:
  label: '2. Ataques a las redes TCP/IP'
  order: 2
---

## Mirar

- Los protocolos básicos [[protocolos-sin-autenticacion|no comprueban quién habla]].
- Reconocimiento [[reconocimiento-pasivo|pasivo]]: sin tocar la red, no se detecta. [[reconocimiento-activo|Activo]]: deja huella.
- [[barrido-de-red|Barrido]]: qué equipos hay. [[escaneo-de-puertos|Escaneo]]: qué puertos. SYN-ACK, abierto; RST, cerrado; nada, filtrado.
- [[identificar-el-servicio|Identificar el servicio]]: programa y versión, para buscar sus CVE.
- [[detectar-un-escaneo|Se detecta]] por muchos puertos o muchos equipos desde un mismo origen.

## Escuchar

- [[analizador-de-trafico|Analizador de tráfico]]: guarda lo que pasa por la tarjeta.
- [[escuchar-en-un-switch|Con un switch]] se ve poco, salvo que se le [[inundacion-mac|llene la tabla de MAC]].

## Suplantar

- [[arp|ARP]]: de IP a MAC, sin comprobar. [[suplantacion-arp|Suplantarlo]] pone al atacante de [[intermediario|intermediario]]. Pista: dos IP con la misma MAC.
- [[dhcp-falso|DHCP falso]]: dice que el router o el DNS es él.
- [[defensas-en-el-switch|Defensas]]: DHCP snooping e inspección de ARP.
- [[envenenamiento-dns|Envenenar la caché DNS]]: respuesta falsa guardada. [[dnssec|DNSSEC]] firma; el [[dns-cifrado|DNS cifrado]] oculta.
- [[suplantacion-ip|Suplantar la IP]]: las respuestas no vuelven al atacante. Se para con [[filtrado-de-origen|filtrado de origen]].

## TCP

- [[numeros-de-secuencia-al-azar|Números de secuencia]] imposibles de predecir.
- Quien ve el tráfico puede [[cortar-una-conexion|cortar la conexión]] con un RST o [[secuestro-de-sesion|colar datos]].

## Defensa de fondo

- [[cifrar-de-extremo-a-extremo|Cifrar y autenticar de extremo a extremo]]. No evita que corten la comunicación.
