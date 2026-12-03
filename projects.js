/* Catalogue de projets de formation. Ne jamais publier de données sensibles. */
window.portfolioProjects = [
  {
    "title": "Restructuration d’un réseau d’entreprise",
    "category": "Réseaux",
    "training": "Projet 01 · Formation",
    "summary": "Refonte d’un réseau initialement non segmenté pour isoler les utilisateurs, les salles de formation, les serveurs et les équipements d’administration.",
    "tools": [
      "VLAN",
      "Switch L3",
      "Routage inter-VLAN",
      "DHCP",
      "Bind9",
      "Apache",
      "SFTP"
    ],
    "diagram": [
      "Utilisateurs / VLAN",
      "Cœur L3",
      "Services réseau"
    ],
    "tasks": [
      "Analyser l’existant, définir les sous-réseaux et justifier les choix d’équipements.",
      "Configurer la segmentation, le routage inter-VLAN et les restrictions d’accès.",
      "Déployer les services DNS, DHCP, Web, SFTP et l’environnement Wi-Fi.",
      "Documenter les configurations et réaliser des tests de connectivité et d’accès."
    ],
    "outcome": "Les tests consignés dans le rapport indiquent que les sous-réseaux et les restrictions d’accès fonctionnent. Les accès Web, DNS et SFTP sont documentés.",
    "link": "cahiers-des-charges.html#cdc-01"
  },
  {
    "title": "Accès distant sécurisé par VPN",
    "category": "Sécurité",
    "training": "Projet 02 · Formation",
    "summary": "Mise en place d’un VPN client-to-site pour permettre aux collaborateurs d’accéder aux ressources internes à distance.",
    "tools": [
      "pfSense",
      "OpenVPN",
      "PKI",
      "Certificats",
      "TLS"
    ],
    "diagram": [
      "Poste distant",
      "Tunnel VPN",
      "Ressources internes"
    ],
    "tasks": [
      "Comparer les solutions et retenir pfSense avec OpenVPN.",
      "Configurer l’autorité de certification, les certificats et le serveur VPN.",
      "Préparer les profils clients et installer le logiciel sur un poste de test.",
      "Documenter la connexion et la vérification de l’adresse attribuée dans le tunnel."
    ],
    "outcome": "Le dossier présente la procédure de connexion client et de contrôle de l’adresse VPN. L’authentification multifacteur est identifiée comme une amélioration future.",
    "link": "cahiers-des-charges.html#cdc-02"
  },
  {
    "title": "Mise en place d’une DMZ",
    "category": "Sécurité",
    "training": "Projet 03 · Formation",
    "summary": "Conception d’une zone réseau intermédiaire pour publier un serveur Web tout en limitant son accès au réseau interne.",
    "tools": [
      "pfSense",
      "DMZ",
      "NAT",
      "Apache",
      "MariaDB",
      "SFTP"
    ],
    "diagram": [
      "Internet",
      "Pare-feu / DMZ",
      "LAN protégé"
    ],
    "tasks": [
      "Comparer les architectures à un et deux pare-feu, puis retenir une architecture à trois interfaces.",
      "Déployer Apache, MariaDB et SFTP dans les zones prévues.",
      "Configurer les règles de filtrage et la redirection NAT selon les flux autorisés.",
      "Tester les accès Web, SFTP, base de données et Internet depuis les zones concernées."
    ],
    "outcome": "Le rapport documente les tests d’accès aux services, la connectivité Internet des zones et la vérification de la redirection NAT.",
    "link": "cahiers-des-charges.html#cdc-03"
  },
  {
    "title": "Sécurisation des accès Internet",
    "category": "Sécurité",
    "training": "Projet 05 · Formation",
    "summary": "Déploiement d’un proxy filtrant pour adapter l’accès Internet aux profils des utilisateurs et centraliser les paramètres des postes.",
    "tools": [
      "Squid",
      "pfSense",
      "LDAP",
      "Active Directory",
      "GPO"
    ],
    "diagram": [
      "Postes / GPO",
      "Proxy Squid",
      "Internet"
    ],
    "tasks": [
      "Comparer les solutions de filtrage et sélectionner Squid.",
      "Mettre en place l’authentification LDAP et les règles d’accès par groupe.",
      "Configurer la journalisation et les règles du pare-feu.",
      "Déployer les paramètres proxy via GPO et empêcher leur modification par les utilisateurs."
    ],
    "outcome": "Les tests finaux montrent l’application automatique des paramètres proxy, leur verrouillage et le blocage des catégories de sites testées.",
    "link": "cahiers-des-charges.html#cdc-05"
  },
  {
    "title": "Supervision d’une infrastructure informatique",
    "category": "Systèmes",
    "training": "Projet 06 · Formation",
    "summary": "Conception d’une plateforme de supervision centralisée pour détecter les anomalies et suivre la disponibilité des équipements et services.",
    "tools": [
      "Prometheus",
      "Grafana",
      "SNMP",
      "Linux",
      "Windows Server",
      "Alerting"
    ],
    "diagram": [
      "Serveurs / SNMP",
      "Prometheus",
      "Grafana / alertes"
    ],
    "tasks": [
      "Comparer Nagios, Zabbix, Centreon et Prometheus avec Grafana.",
      "Configurer les exportateurs Linux, Windows, Apache, MariaDB, SNMP et Blackbox.",
      "Intégrer les métriques dans Prometheus et créer des tableaux de bord Grafana.",
      "Mettre en place des règles d’alerte pour surveiller les ressources et services."
    ],
    "outcome": "Le dossier présente les tableaux de bord des équipements et services supervisés, ainsi que les règles d’alerte créées.",
    "link": "cahiers-des-charges.html#cdc-06"
  },
  {
    "title": "Automatisation du déploiement de GLPI",
    "category": "Support",
    "training": "Projet 07 · Formation",
    "summary": "Automatiser l’installation d’une solution de gestion de parc et de ticketing pour standardiser les déploiements et réduire les interventions manuelles.",
    "tools": [
      "Ansible",
      "GLPI",
      "Debian",
      "YAML",
      "Apache",
      "MariaDB",
      "Fail2Ban"
    ],
    "diagram": [
      "Contrôleur Ansible",
      "SSH / rôles",
      "Serveur GLPI"
    ],
    "tasks": [
      "Préparer le contrôleur Ansible, l’inventaire et les connexions SSH.",
      "Structurer le playbook en rôles serveur Web, base de données et application.",
      "Automatiser la configuration HTTPS, Fail2Ban et le pare-feu UFW.",
      "Exécuter le playbook et vérifier l’accès à l’interface GLPI."
    ],
    "outcome": "Le rapport montre l’accès à GLPI depuis le navigateur, avec un certificat auto-signé dans la maquette, et documente les vérifications de sécurité.",
    "link": "cahiers-des-charges.html#cdc-07"
  },
  {
    "title": "Détection d’intrusions et centralisation des journaux",
    "category": "Sécurité",
    "training": "Projet 08 · Formation",
    "summary": "Mise en place d’une maquette IDS et SIEM pour détecter des comportements suspects et centraliser les événements de sécurité.",
    "tools": [
      "OPNsense",
      "Suricata",
      "Graylog",
      "Syslog",
      "IDS",
      "SIEM"
    ],
    "diagram": [
      "Trafic réseau",
      "Suricata / IDS",
      "Graylog / SIEM"
    ],
    "tasks": [
      "Concevoir une architecture de détection et d’analyse centralisée.",
      "Activer Suricata et configurer des règles de détection adaptées aux scénarios de laboratoire.",
      "Transmettre les événements vers Graylog et organiser les flux de journaux.",
      "Analyser les traces obtenues lors de simulations contrôlées de trafic suspect."
    ],
    "outcome": "Les journaux documentés montrent la détection de scans réseau et d’autres scénarios de test. L’envoi d’alertes par e-mail figure parmi les perspectives d’amélioration.",
    "link": "cahiers-des-charges.html#cdc-08"
  },
  {
    "title": "Audit et renforcement de la sécurité Active Directory",
    "category": "Sécurité",
    "training": "Projet 10 · Formation",
    "summary": "Évaluation de la sécurité d’un annuaire Active Directory et mise en œuvre d’une maquette de détection et de réponse aux incidents.",
    "tools": [
      "Active Directory",
      "PingCastle",
      "Purple Knight",
      "Wazuh",
      "SIEM",
      "Active Response"
    ],
    "diagram": [
      "Audit AD",
      "Wazuh / analyse",
      "Réponse automatique"
    ],
    "tasks": [
      "Évaluer les risques et mauvaises configurations avec PingCastle et Purple Knight.",
      "Étudier les mesures de durcissement des identités et des privilèges.",
      "Centraliser les événements de sécurité Windows dans Wazuh.",
      "Observer la détection de scénarios d’attaque simulés en laboratoire et configurer une réponse automatique."
    ],
    "outcome": "Le rapport présente les résultats d’audit, les alertes Wazuh et un test de réponse active avec création d’une règle de blocage dans le pare-feu Windows.",
    "link": "cahiers-des-charges.html#cdc-10"
  }
];
