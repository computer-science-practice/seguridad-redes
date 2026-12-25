---
title: 'Topic 15. IPsec and VPNs'
description: Summary of Network Security topic 15 for revision.
sidebar:
  label: '15. IPsec and VPNs'
  order: 15
---

## VPN

- Encrypted and authenticated [[que-da-una-vpn|tunnel]] across someone else's network.
- [[de-sitio-a-sitio|Site-to-site]]: between gateways. [[de-acceso-remoto|Remote access]]: from a person to the gateway.
- [[malla-o-estrella|Star]]: n − 1 tunnels. Mesh: n(n − 1)/2.

## IPsec

- [[ah|AH]]: authenticates, does not encrypt. [[esp|ESP]]: encrypts and authenticates.
- [[modo-transporte|Transport]]: leaves the IP header. [[modo-tunel|Tunnel]]: puts the whole packet into another.
- [[asociacion-de-seguridad|Association]]: one direction only. [[ventana-antirrepeticion|Window]]: rejects repeated ones.
- [[ikev2|IKEv2]]: four messages, UDP 500. [[ipsec-y-nat|With NAT]], UDP 4500.
- [[tamano-con-ipsec|Size]]: at least 54 more bytes.

## Others

- [[wireguard|WireGuard]]: one set of algorithms, and public keys with their addresses.
- [[vpn-sobre-tls|Over TLS]]: over 443. [[vpn-anticuadas|PPTP]]: no.

## Care

- [[tunel-dividido|Split]] or full tunnel.
- It [[donde-acaba-la-vpn|ends at the gateway]]: after that, firewall.
- [[la-pasarela-es-un-objetivo|Gateway]]: up to date and with a second factor.
- It [[lo-que-no-hace-una-vpn|does not clean]] devices or give anonymity.
