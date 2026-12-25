---
title: 'Tema 17. SSH'
description: Resumen del tema 17 de Seguridad en Redes para repasar.
sidebar:
  label: '17. SSH'
  order: 17
---

## Por dentro

- [[capas-de-ssh|Tres capas]]: transporte, autenticación y conexión.
- [[algoritmos-de-ssh|Algoritmos]]: intercambio híbrido y claves Ed25519.

## El servidor

- [[clave-del-equipo|Clave del equipo]]. [[confiar-la-primera-vez|La primera vez]], comparar la huella.
- [[clave-que-cambia|Si cambia]], preguntar antes de seguir.

## La persona

- [[entrar-con-clave|Con clave]], mejor que con [[entrar-con-contrasena|contraseña]].
- La privada, con [[frase-de-paso|frase de paso]] o en una [[llave-fisica-en-ssh|llave física]].
- [[agente-ssh|Agente]]: firma sin dar la clave. [[reenviar-el-agente|No reenviarlo]]: mejor [[salto-con-ssh|saltar con -J]].

## Túneles

- [[tunel-local|Local]] (-L), [[tunel-remoto|remoto]] (-R) y [[tunel-dinamico|dinámico]] (-D).
- [[vigilar-los-tuneles|Se vigilan]] y se apagan donde no hacen falta.

## Orden

- [[limitar-una-clave|Limitar]] las claves de tareas automáticas; borrar las [[claves-olvidadas|olvidadas]].
- [[certificados-ssh|Certificados SSH]]: caducan en horas.
- [[cerrar-el-servidor-ssh|Servidor]]: sin root, sin contraseñas y por grupos. [[el-primer-valor-gana|Vale el primer valor]].
- [[ssh-al-dia|Al día]] y [[fuerza-bruta-en-ssh|sin exponer]].
