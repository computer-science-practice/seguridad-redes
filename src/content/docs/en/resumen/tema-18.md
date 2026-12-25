---
title: 'Topic 18. Secure email'
description: Summary of Network Security topic 18 for revision.
sidebar:
  label: '18. Secure email'
  order: 18
---

## The problem

- [[correo-sin-autenticar|SMTP does not check]] the sender. There are [[dos-remitentes|two]]: the envelope's and the From field's.

## The three checks

- [[spf|SPF]]: which IPs may send. It [[limites-de-spf|fails]] with forwarding.
- [[dkim|DKIM]]: the domain's signature. [[limites-de-dkim|Anyone]] can sign with theirs.
- [[dmarc|DMARC]]: one of the two passes and [[alineacion|matches]] the From field.
- [[desplegar-dmarc|In steps]]: `none`, `quarantine`, `reject`.
- It [[lo-que-no-para-dmarc|does not stop]] similar domains or stolen accounts.

## Between servers

- [[tls-entre-servidores|STARTTLS]] by goodwill. [[mta-sts|MTA-STS]] and [[dane|DANE]] demand it.
- [[correo-en-cada-tramo|Each server]] sees the message.

## End to end

- [[s-mime|S/MIME]]: certificates. [[openpgp|OpenPGP]]: your own keys.
- [[lo-que-no-tapa-el-cifrado-de-correo|In view]]: who, to whom, when and often the subject.

## At the clinic

- Incoming [[filtro-de-correo|filter]], [[no-ser-un-repetidor|no open relay]] and [[buzones-protegidos|mailboxes]] with a second factor.
