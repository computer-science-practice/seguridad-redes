---
title: 'Topic 11. Applied cryptography'
description: Summary of Network Security topic 11 for revision.
sidebar:
  label: '11. Applied cryptography'
  order: 11
---

## Rules

- [[principio-de-kerckhoffs|Kerckhoffs]]: only the key is secret. [[no-inventar-criptografia|Do not invent]].
- [[bits-de-seguridad|Bits of security]]: each bit doubles the work. 128 bits: AES-128, RSA-3072, 256-bit curve.
- [[numeros-aleatorios|Randomness]] from the operating system.

## Encrypting

- [[bloque-o-flujo|In blocks]] (AES, with a mode) or in a stream (ChaCha20).
- [[no-repetir-el-nonce|Do not repeat the nonce]] with the same key: C1 ⊕ C2 = M1 ⊕ M2.
- [[cifrar-no-protege-de-cambios|Encrypting does not prevent changes]]: [[cifrado-autenticado|authenticated encryption]] is used (AES-GCM, ChaCha20-Poly1305).

## Hashing and signing

- [[propiedades-de-un-hash|Hash]]: preimage, second preimage, collision. Collision in [[paradoja-del-cumpleanos|2^(n/2)]].
- [[que-hash-usar|SHA-256 or SHA-3]]; not MD5 or SHA-1.
- [[hmac|HMAC]]: hash with a key. [[derivar-claves|One key, one use]].
- [[intercambio-de-claves|X25519]] for agreeing; [[que-firma-usar|Ed25519]], ECDSA or RSA for signing.
- [[cifrado-hibrido|Hybrid]]: what is large with symmetric, the key with asymmetric.

## Keys

- [[ciclo-de-vida-de-una-clave|Life cycle]]: create, hand out, use, change, destroy. The valuable ones, in an [[hsm|HSM]].

## Post-quantum

- RSA, DH and curves [[amenaza-cuantica|would fall]]; not AES-256 and SHA-256.
- [[grabar-ahora-descifrar-despues|Record now]], decrypt later.
- [[algoritmos-poscuanticos|ML-KEM]] for agreeing; ML-DSA and SLH-DSA for signing. For now, [[intercambio-hibrido|hybrid]].
- [[calendario-poscuantico|NIST]]: advised against after 2030, forbidden after 2035.
