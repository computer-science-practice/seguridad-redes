---
title: Resources
description: External resources for Network Security.
sidebar:
  order: 0
tableOfContents: false
---

Practice sites, books, tools and documentation from outside this website that are useful for the subject. They are
all free; if one asks for an account, it says so. Each one shows its language and the topics it helps with most.

Always practise on sites made for it, like those here, or on your own computers. Trying things on someone else's
without permission may be a crime, even if you break nothing.

## To practise

- **[OverTheWire: Bandit](https://overthewire.org/wargames/bandit/)** · English. A game in levels for beginners: you
  log in to a server over SSH and have to find the password for the next level. Topics 13 and 17.
- **[Web Security Academy](https://portswigger.net/web-security)** · English. Explanations and labs on website flaws:
  SQL injection, XSS, permissions. The labs ask for a free account. Topic 4.
- **[Cryptopals](https://cryptopals.com/)** · English. Cryptography challenges solved by programming. They teach why
  badly used ciphers fail. It is hard. Topic 11.
- **[CyberChef](https://gchq.github.io/CyberChef/)** · English. A toolbox in the browser for trying out hashes, HMAC,
  ciphers and codes. Topics 11 and 13.
- **[Learn and Test DMARC](https://www.learndmarc.com/)** · English. It draws step by step how SPF, DKIM and DMARC are
  checked, and has a quiz. Topic 18.
- **[Phishing Quiz](https://phishingquiz.withgoogle.com/)** · several languages. Real and fake emails: you have to say
  which is which. There is no need to enter your real email address. Topic 4.
- **[CVSS 4.0 calculator](https://www.first.org/cvss/calculator/4.0)** · English. The official one: you change each
  detail of a vulnerability and see how the score changes. Topic 1.

## Books

- **[Security Engineering](https://www.cl.cam.ac.uk/archive/rja14/book.html)**, by Ross Anderson · English. A very
  well-known book, complete and in PDF on the author's website. It talks about machines, but above all about people and
  money. Topics 1, 4, 11 and 13.
- **[Computer Security](https://textbook.cs161.org/)**, from the University of California, Berkeley · English. A short,
  clear online book, with a [part on network security](https://textbook.cs161.org/network/). Topics 2, 3, 5, 8, 11, 14
  and 16.
- **[A Graduate Course in Applied Cryptography](https://toc.cryptobook.us/)**, by Dan Boneh and Victor Shoup · English.
  Cryptography with proofs. Far beyond this subject, for those who want to know why. Topics 11 and 12.

## Tools and their documentation

- **[Wireshark guide](https://www.wireshark.org/docs/wsug_html_chunked/)** and
  **[sample captures](https://wiki.wireshark.org/SampleCaptures)** · English. For looking at packets without having to
  capture them yourself. Topics 2, 14 and 16.
- **[netfilter and iptables documentation](https://www.netfilter.org/documentation/)** and
  **[iptables on ArchWiki](https://wiki.archlinux.org/title/Iptables)** · English. The first is the official one; the
  second, a good summary. Topic 6.
- **[Suricata guide](https://docs.suricata.io/en/latest/)** · English. All the rule keywords, with examples. Topics 8
  and 9.
- **[sshd_config](https://man.openbsd.org/sshd_config)** · English. All the options of the OpenSSH server. Topic 17.
- **[WireGuard](https://www.wireguard.com/)** · English. The project's page explains the idea in a few paragraphs.
  Topic 15.
- **[OpenSSL Cookbook](https://www.feistyduck.com/books/openssl-cookbook/)** · English. Recipes for creating keys and
  certificates and for testing servers. Topics 12 and 16.

## TLS and certificates

- **[The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/)** · English. A TLS 1.3 connection explained byte by
  byte. Topic 16.
- **[SSL Server Test](https://www.ssllabs.com/ssltest/)** · English. It grades a website's TLS configuration and
  explains what to correct. Use it with your own. Topic 16.
- **[SSL Configuration Generator](https://ssl-config.mozilla.org/)** · English. From Mozilla: you choose your server and
  it gives you a good configuration. Topic 16.
- **[How Let's Encrypt works](https://letsencrypt.org/how-it-works/)** · English. How a certificate is requested
  automatically. Topic 12.
- **[KRACK Attacks](https://www.krackattacks.com/)** · English. The page of those who discovered the WPA2 flaw, with
  questions and answers. Topic 14.

## Guides and standards

- **[MITRE ATT&CK](https://attack.mitre.org/)** · English. The catalogue of attackers' tactics and techniques, with how
  to detect them. Topics 8 and 10.
- **[OWASP Top 10](https://owasp.org/projects/top-ten)** and
  **[Cheat Sheet Series](https://cheatsheetseries.owasp.org/)** · English. The most common website risks, and short
  pages on how to avoid them. Topics 4, 13 and 16.
- **[NVD](https://nvd.nist.gov/)** · English. The vulnerability database: search for a CVE and look at its score. Topic 1.
- **[NIST digital identity guidelines](https://pages.nist.gov/800-63-4/)** · English. This website's password rules come
  from there. Topic 13.
- **[Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final)** and
  **[incident response](https://csrc.nist.gov/pubs/sp/800/61/r3/final)**, from NIST · English. The reference documents
  on zero trust and on incidents. Topics 7 and 10.
- **[Guide to notifying personal data breaches](https://www.aepd.es/guias/guia-brechas-seguridad.pdf)**, from the
  Spanish Data Protection Agency · Spanish, in PDF. When and how to notify. Topic 10.
