---
title: 'Tema 15. IPsec y VPN'
description: Resumen del tema 15 de Seguridad en Redes para repasar.
sidebar:
  label: '15. IPsec y VPN'
  order: 15
---

## VPN

- [[que-da-una-vpn|Túnel]] cifrado y autenticado por una red ajena.
- [[de-sitio-a-sitio|De sitio a sitio]]: entre pasarelas. [[de-acceso-remoto|De acceso remoto]]: de una persona a la pasarela.
- [[malla-o-estrella|Estrella]]: n − 1 túneles. Malla: n(n − 1)/2.

## IPsec

- [[ah|AH]]: autentica, no cifra. [[esp|ESP]]: cifra y autentica.
- [[modo-transporte|Transporte]]: deja la cabecera IP. [[modo-tunel|Túnel]]: mete el paquete entero en otro.
- [[asociacion-de-seguridad|Asociación]]: un solo sentido. [[ventana-antirrepeticion|Ventana]]: rechaza repetidos.
- [[ikev2|IKEv2]]: cuatro mensajes, UDP 500. [[ipsec-y-nat|Con NAT]], UDP 4500.
- [[tamano-con-ipsec|Tamaño]]: al menos 54 bytes más.

## Otras

- [[wireguard|WireGuard]]: un juego de algoritmos y claves públicas con sus direcciones.
- [[vpn-sobre-tls|Sobre TLS]]: por el 443. [[vpn-anticuadas|PPTP]]: no.

## Cuidados

- [[tunel-dividido|Túnel dividido]] o completo.
- [[donde-acaba-la-vpn|Acaba en la pasarela]]: después, cortafuegos.
- [[la-pasarela-es-un-objetivo|Pasarela]]: al día y con segundo factor.
- [[lo-que-no-hace-una-vpn|No limpia]] equipos ni da anonimato.
