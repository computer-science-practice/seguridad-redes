# Network Security

The Network Security subject of **Computer Science Practice**, a project with study material for the
Computer Engineering degree: how a network is attacked and how it is protected, firewalls and iptables,
intrusion detection with Suricata, incident response, certificates, authentication, and the protocols that
protect Wi-Fi, the web, VPNs and email. Attacks are explained by how they work, how they are detected and how
they are prevented, with no instructions for launching them. The content follows the curricula of Spanish
universities.

Website: https://computer-science-practice.github.io/seguridad-redes/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, attacks, defences, protocols… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 541 exercises at three levels, almost all multiple-choice, with hints and the reason for each option, and an exam per topic: firewall and Suricata rules, logs, configurations and cases. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Practice sites, books, tools, guides and standards. |
| References | Where the material comes from, with the subject bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Eighteen topics in five blocks:

**Threats**

1. [Security and risk](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-1/)
2. [Attacks on TCP/IP networks](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-2/)
3. [Denial of service](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-3/)
4. [Attacks on people and programs](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-4/)

**Protecting the network**

5. [Firewalls](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-5/)
6. [Filtering rules with iptables](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-6/)
7. [Demilitarised zones, bastions and zero trust](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-7/)

**Detecting and responding**

8. [Intrusion detection](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-8/)
9. [Suricata rules](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-9/)
10. [Logs, SIEM and incident response](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-10/)

**Cryptography and authentication**

11. [Applied cryptography](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-11/)
12. [Certificates and PKI](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-12/)
13. [Authentication](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-13/)

**Secure protocols**

14. [Wi-Fi: from WEP to WPA3](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-14/)
15. [IPsec and VPNs](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-15/)
16. [TLS](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-16/)
17. [SSH](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-17/)
18. [Secure email](https://computer-science-practice.github.io/seguridad-redes/en/temario/tema-18/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← questions for each topic (one YAML file each, in both languages)
src/content/temas/       ← how many questions of each level appear in practice and in the exam
src/content/diagramas/   ← figures of the topics (networks, messages over time and fields)
astro.config.mjs         ← subject configuration
```

The shared configuration, header, footer, figures and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, is merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
