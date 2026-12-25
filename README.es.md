# Seguridad en Redes

Asignatura de Seguridad en Redes de **Computer Science Practice**, un proyecto con material de refuerzo
para el Grado en Ingeniería Informática: cómo se ataca una red y cómo se protege, cortafuegos e iptables,
detección de intrusos con Suricata, respuesta a incidentes, certificados, autenticación, y los protocolos
que protegen la Wi-Fi, la web, las VPN y el correo. De los ataques se explica cómo funcionan, cómo se
detectan y cómo se evitan, sin instrucciones para lanzarlos. El contenido sigue los planes de estudio de las
universidades españolas.

Web: https://computer-science-practice.github.io/seguridad-redes/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con ejemplos propios. |
| Conceptos | Una ficha por concepto: definiciones, ataques, defensas, protocolos… |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 541 ejercicios de tres niveles, casi todos de tipo test, con pistas y la razón de cada opción, y un examen por tema: reglas de cortafuegos y de Suricata, registros, configuraciones y casos. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Recursos | Webs para practicar, libros, herramientas, guías y normas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Dieciocho temas en cinco bloques:

**Amenazas**

1. [Seguridad y riesgo](https://computer-science-practice.github.io/seguridad-redes/temario/tema-1/)
2. [Ataques a las redes TCP/IP](https://computer-science-practice.github.io/seguridad-redes/temario/tema-2/)
3. [Denegación de servicio](https://computer-science-practice.github.io/seguridad-redes/temario/tema-3/)
4. [Ataques a personas y programas](https://computer-science-practice.github.io/seguridad-redes/temario/tema-4/)

**Proteger la red**

5. [Cortafuegos](https://computer-science-practice.github.io/seguridad-redes/temario/tema-5/)
6. [Reglas de filtrado con iptables](https://computer-science-practice.github.io/seguridad-redes/temario/tema-6/)
7. [Zonas desmilitarizadas, bastiones y confianza cero](https://computer-science-practice.github.io/seguridad-redes/temario/tema-7/)

**Detectar y responder**

8. [Detección de intrusos](https://computer-science-practice.github.io/seguridad-redes/temario/tema-8/)
9. [Reglas de Suricata](https://computer-science-practice.github.io/seguridad-redes/temario/tema-9/)
10. [Registros, SIEM y respuesta a incidentes](https://computer-science-practice.github.io/seguridad-redes/temario/tema-10/)

**Criptografía y autenticación**

11. [Criptografía aplicada](https://computer-science-practice.github.io/seguridad-redes/temario/tema-11/)
12. [Certificados y PKI](https://computer-science-practice.github.io/seguridad-redes/temario/tema-12/)
13. [Autenticación](https://computer-science-practice.github.io/seguridad-redes/temario/tema-13/)

**Protocolos seguros**

14. [Wi-Fi: de WEP a WPA3](https://computer-science-practice.github.io/seguridad-redes/temario/tema-14/)
15. [IPsec y VPN](https://computer-science-practice.github.io/seguridad-redes/temario/tema-15/)
16. [TLS](https://computer-science-practice.github.io/seguridad-redes/temario/tema-16/)
17. [SSH](https://computer-science-practice.github.io/seguridad-redes/temario/tema-17/)
18. [Correo seguro](https://computer-science-practice.github.io/seguridad-redes/temario/tema-18/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← preguntas de cada tema (una por archivo YAML, en los dos idiomas)
src/content/temas/       ← cuántas preguntas de cada nivel salen en la práctica y en el examen
src/content/diagramas/   ← figuras de los temas (redes, mensajes en el tiempo y campos)
astro.config.mjs         ← configuración de la asignatura
```

La configuración común, el encabezado, el pie, las figuras y el despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
