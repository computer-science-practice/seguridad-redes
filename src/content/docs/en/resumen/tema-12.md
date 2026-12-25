---
title: 'Topic 12. Certificates and PKI'
description: Summary of Network Security topic 12 for revision.
sidebar:
  label: '12. Certificates and PKI'
  order: 12
---

## Certificate

- [[certificado-digital|Certificate]]: name and public key, signed by an authority. [[contenido-de-un-certificado|X.509]].
- [[nombres-del-certificado|SAN]]: the names; the asterisk covers one level.
- It [[lo-que-no-dice-un-certificado|does not say]] that the site is honest.

## Trust

- [[cadena-de-certificados|Chain]]: end, intermediate, root. The root is in the [[almacen-de-confianza|store]].
- [[validar-un-certificado|Checking]]: signatures, dates, name, that a CA signs, revocation, and that the server has the key.
- [[solicitar-un-certificado|CSR]]: the private key does not leave. [[tipos-de-validacion|DV, OV, EV]]. [[acme|ACME]] automates it.

## End

- [[caducidad-de-un-certificado|Maximum life]]: 200 days in 2026, 100 in 2027, 47 in 2029.
- [[revocar-un-certificado|Revoking]]: CRL or OCSP. [[fallo-blando|Soft fail]]: if they do not answer, it carries on. [[grapado-ocsp|Stapling]]: the server brings it.

## Control

- [[transparencia-de-certificados|Transparency]]: public log of all of them. [[registro-caa|CAA]]: who can issue.
- [[autoridad-privada|Private authority]] for what is internal; [[certificado-autofirmado|self-signed]], with no guarantee.
- [[autenticacion-mutua|mTLS]]: the client identifies itself too.
- [[firma-electronica-legal|Qualified signature]]: worth the same as a handwritten one.
