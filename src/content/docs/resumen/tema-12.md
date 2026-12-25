---
title: 'Tema 12. Certificados y PKI'
description: Resumen del tema 12 de Seguridad en Redes para repasar.
sidebar:
  label: '12. Certificados y PKI'
  order: 12
---

## Certificado

- [[certificado-digital|Certificado]]: nombre y clave pública, firmados por una autoridad. [[contenido-de-un-certificado|X.509]].
- [[nombres-del-certificado|SAN]]: los nombres; el asterisco cubre un nivel.
- [[lo-que-no-dice-un-certificado|No dice]] que el sitio sea honrado.

## Confianza

- [[cadena-de-certificados|Cadena]]: final, intermedia, raíz. La raíz está en el [[almacen-de-confianza|almacén]].
- [[validar-un-certificado|Comprobar]]: firmas, fechas, nombre, que firme una CA, revocación, y que el servidor tiene la clave.
- [[solicitar-un-certificado|CSR]]: la clave privada no sale. [[tipos-de-validacion|DV, OV, EV]]. [[acme|ACME]] lo automatiza.

## Fin

- [[caducidad-de-un-certificado|Duración máxima]]: 200 días en 2026, 100 en 2027, 47 en 2029.
- [[revocar-un-certificado|Revocar]]: CRL u OCSP. [[fallo-blando|Fallo blando]]: si no contestan, se sigue. [[grapado-ocsp|Grapado]]: lo trae el servidor.

## Control

- [[transparencia-de-certificados|Transparencia]]: registro público de todos. [[registro-caa|CAA]]: quién puede emitir.
- [[autoridad-privada|Autoridad privada]] para lo interno; [[certificado-autofirmado|autofirmado]], sin garantía.
- [[autenticacion-mutua|mTLS]]: también se identifica el cliente.
- [[firma-electronica-legal|Firma cualificada]]: vale como la hecha a mano.
