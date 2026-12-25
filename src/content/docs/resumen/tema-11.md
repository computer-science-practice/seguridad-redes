---
title: 'Tema 11. Criptografía aplicada'
description: Resumen del tema 11 de Seguridad en Redes para repasar.
sidebar:
  label: '11. Criptografía aplicada'
  order: 11
---

## Reglas

- [[principio-de-kerckhoffs|Kerckhoffs]]: solo la clave es secreta. [[no-inventar-criptografia|No inventar]].
- [[bits-de-seguridad|Bits de seguridad]]: cada bit dobla el trabajo. 128 bits: AES-128, RSA-3072, curva de 256.
- [[numeros-aleatorios|Azar]] del sistema operativo.

## Cifrar

- [[bloque-o-flujo|Por bloques]] (AES, con un modo) o en flujo (ChaCha20).
- [[no-repetir-el-nonce|No repetir el nonce]] con la misma clave: C1 ⊕ C2 = M1 ⊕ M2.
- [[cifrar-no-protege-de-cambios|Cifrar no evita cambios]]: se usa [[cifrado-autenticado|cifrado autenticado]] (AES-GCM, ChaCha20-Poly1305).

## Resumir y firmar

- [[propiedades-de-un-hash|Hash]]: preimagen, segunda preimagen, colisión. Colisión en [[paradoja-del-cumpleanos|2^(n/2)]].
- [[que-hash-usar|SHA-256 o SHA-3]]; MD5 y SHA-1, no.
- [[hmac|HMAC]]: resumen con clave. [[derivar-claves|Una clave, un uso]].
- [[intercambio-de-claves|X25519]] para acordar; [[que-firma-usar|Ed25519]], ECDSA o RSA para firmar.
- [[cifrado-hibrido|Híbrido]]: lo grande con simétrica, la clave con asimétrica.

## Claves

- [[ciclo-de-vida-de-una-clave|Ciclo]]: crear, repartir, usar, cambiar, destruir. Las valiosas, en un [[hsm|HSM]].

## Poscuántica

- [[amenaza-cuantica|Caerían]] RSA, DH y curvas; AES-256 y SHA-256, no.
- [[grabar-ahora-descifrar-despues|Grabar ahora]], descifrar después.
- [[algoritmos-poscuanticos|ML-KEM]] para acordar; ML-DSA y SLH-DSA para firmar. De momento, [[intercambio-hibrido|híbrido]].
- [[calendario-poscuantico|NIST]]: desaconsejado tras 2030, prohibido tras 2035.
