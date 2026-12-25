---
title: Recursos
description: Recursos externos para Seguridad en Redes.
sidebar:
  order: 0
tableOfContents: false
---

Webs para practicar, libros, herramientas y documentación de fuera de esta web que sirven para la asignatura.
Todos son gratuitos; si alguno pide cuenta, se dice. En cada uno se indica el idioma y los temas con los que
más ayuda.

Practica siempre en sitios hechos para eso, como los de aquí, o en equipos tuyos. Probar en los de otra persona sin
permiso puede ser delito, aunque no rompas nada.

## Para practicar

- **[OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)** · inglés. Un juego por niveles para quien
  empieza: se entra por SSH en un servidor y hay que encontrar la contraseña del nivel siguiente. Temas 13 y 17.
- **[Web Security Academy](https://portswigger.net/web-security)** · inglés. Explicaciones y laboratorios sobre
  fallos de las webs: inyección SQL, XSS, permisos. Los laboratorios piden una cuenta gratuita. Tema 4.
- **[Cryptopals](https://cryptopals.com/)** · inglés. Retos de criptografía que se resuelven programando. Enseñan por
  qué fallan los cifrados mal usados. Es difícil. Tema 11.
- **[CyberChef](https://gchq.github.io/CyberChef/)** · inglés. Una caja de herramientas en el navegador para probar
  hashes, HMAC, cifrados y códigos. Temas 11 y 13.
- **[Learn and Test DMARC](https://www.learndmarc.com/)** · inglés. Dibuja paso a paso cómo se comprueban SPF, DKIM y
  DMARC, y tiene un cuestionario. Tema 18.
- **[Phishing Quiz](https://phishingquiz.withgoogle.com/)** · varios idiomas. Correos verdaderos y falsos: hay que
  decir cuál es cuál. No hace falta poner tu correo de verdad. Tema 4.
- **[Calculadora de CVSS 4.0](https://www.first.org/cvss/calculator/4.0)** · inglés. La oficial: cambias cada dato de
  una vulnerabilidad y ves cómo cambia la nota. Tema 1.

## Libros

- **[Security Engineering](https://www.cl.cam.ac.uk/archive/rja14/book.html)**, de Ross Anderson · inglés. Un libro
  muy conocido, completo y en PDF en la web del autor. Habla de máquinas, pero sobre todo de personas y de dinero.
  Temas 1, 4, 11 y 13.
- **[Computer Security](https://textbook.cs161.org/)**, de la Universidad de California en Berkeley · inglés. Un libro
  en línea, corto y claro, con una [parte de seguridad en redes](https://textbook.cs161.org/network/). Temas 2, 3, 5, 8,
  11, 14 y 16.
- **[A Graduate Course in Applied Cryptography](https://toc.cryptobook.us/)**, de Dan Boneh y Victor Shoup · inglés.
  La criptografía con demostraciones. Mucho más allá de esta asignatura, para quien quiera saber por qué. Temas 11 y 12.

## Herramientas y su documentación

- **[Guía de Wireshark](https://www.wireshark.org/docs/wsug_html_chunked/)** y
  **[capturas de ejemplo](https://wiki.wireshark.org/SampleCaptures)** · inglés. Para mirar paquetes sin tener que
  capturarlos tú. Temas 2, 14 y 16.
- **[Documentación de netfilter e iptables](https://www.netfilter.org/documentation/)** e
  **[iptables en ArchWiki](https://wiki.archlinux.org/title/Iptables)** · inglés. La primera es la oficial; la segunda,
  un buen resumen. Tema 6.
- **[Guía de Suricata](https://docs.suricata.io/en/latest/)** · inglés. Todas las palabras de las reglas, con ejemplos.
  Temas 8 y 9.
- **[sshd_config](https://man.openbsd.org/sshd_config)** · inglés. Todas las opciones del servidor de OpenSSH. Tema 17.
- **[WireGuard](https://www.wireguard.com/)** · inglés. La página del proyecto cuenta la idea en unos párrafos. Tema 15.
- **[OpenSSL Cookbook](https://www.feistyduck.com/books/openssl-cookbook/)** · inglés. Recetas para crear claves y
  certificados y para probar servidores. Temas 12 y 16.

## TLS y certificados

- **[The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/)** · inglés. Una conexión de TLS 1.3 explicada byte a
  byte. Tema 16.
- **[SSL Server Test](https://www.ssllabs.com/ssltest/)** · inglés. Pone nota a la configuración TLS de una web y
  explica qué corregir. Úsalo con las tuyas. Tema 16.
- **[SSL Configuration Generator](https://ssl-config.mozilla.org/)** · inglés. De Mozilla: eliges tu servidor y te da
  una configuración buena. Tema 16.
- **[Cómo funciona Let's Encrypt](https://letsencrypt.org/es/how-it-works/)** · español. Cómo se pide un certificado de
  forma automática. Tema 12.
- **[KRACK Attacks](https://www.krackattacks.com/)** · inglés. La página de quienes descubrieron el fallo de WPA2, con
  preguntas y respuestas. Tema 14.

## Guías y normas

- **[MITRE ATT&CK](https://attack.mitre.org/)** · inglés. El catálogo de tácticas y técnicas de los atacantes, con cómo
  detectarlas. Temas 8 y 10.
- **[OWASP Top 10](https://owasp.org/projects/top-ten)** y
  **[Cheat Sheet Series](https://cheatsheetseries.owasp.org/)** · inglés. Los riesgos más comunes de las webs, y
  páginas cortas sobre cómo evitarlos. Temas 4, 13 y 16.
- **[NVD](https://nvd.nist.gov/)** · inglés. La base de datos de vulnerabilidades: busca un CVE y mira su nota. Tema 1.
- **[Guías de identidad digital del NIST](https://pages.nist.gov/800-63-4/)** · inglés. De ahí salen las normas de
  contraseñas de esta web. Tema 13.
- **[Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final)** y
  **[respuesta a incidentes](https://csrc.nist.gov/pubs/sp/800/61/r3/final)**, del NIST · inglés. Los documentos de
  referencia sobre confianza cero y sobre incidentes. Temas 7 y 10.
- **[Guía para la notificación de brechas de datos personales](https://www.aepd.es/guias/guia-brechas-seguridad.pdf)**, de
  la Agencia Española de Protección de Datos · español, en PDF. Cuándo y cómo hay que avisar. Tema 10.
