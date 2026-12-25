// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'seguridad-redes',
	parts: [
		{ label: { es: 'Amenazas', en: 'Threats' }, topics: [1, 2, 3, 4] },
		{ label: { es: 'Proteger la red', en: 'Protecting the network' }, topics: [5, 6, 7] },
		{ label: { es: 'Detectar y responder', en: 'Detecting and responding' }, topics: [8, 9, 10] },
		{ label: { es: 'Criptografía y autenticación', en: 'Cryptography and authentication' }, topics: [11, 12, 13] },
		{ label: { es: 'Protocolos seguros', en: 'Secure protocols' }, topics: [14, 15, 16, 17, 18] },
	],
	figures: '@computer-science-practice/toolkit/figures/redes/figure.js',
	name: { es: 'Seguridad en Redes', en: 'Network Security' },
	starlight: {
		customCss: [
			'@computer-science-practice/toolkit/styles/uml.css',
			'@computer-science-practice/toolkit/styles/redes.css',
			'@computer-science-practice/toolkit/styles/figures.css',
			'@computer-science-practice/toolkit/programming/styles/codigo.css',
			'@computer-science-practice/toolkit/programming/styles/figuras.css',
			'./src/styles/seguridad-redes.css',
		],
	},
	description: {
		es: 'Cómo se ataca y cómo se protege una red: amenazas, cortafuegos, detección de intrusos, respuesta a incidentes, certificados, autenticación, Wi-Fi, VPN, TLS, SSH y correo seguro.',
		en: 'How a network is attacked and how it is protected: threats, firewalls, intrusion detection, incident response, certificates, authentication, Wi-Fi, VPNs, TLS, SSH and secure email.',
	},
});
