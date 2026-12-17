const STAR={fai:[320,50,'R-FAI','203.0.113.2'],yde:[320,185,'R-YDE','Yaoundé'],dla:[90,185,'R-DLA','Douala'],bfs:[320,320,'R-BFS','Bafoussam'],gar:[550,185,'R-GAR','Garoua'],srv:[540,60,'Serveurs','DNS DHCP MAIL']};
const SL=[['yde','fai'],['yde','dla'],['yde','bfs'],['yde','gar'],['yde','srv']];
const MODULES=[
{id:'arch',n:'Architecture',t:'La vue d’ensemble',sub:'4 sites en étoile',
idea:'CEP est une microfinance avec 4 bureaux. Yaoundé est le <b>centre</b> : tout échange entre agences passe par lui, comme une gare centrale.',
blocks:[['anim',{nodes:STAR,links:SL,steps:[
['gar','gar','Un PC de Garoua veut joindre un PC de Bafoussam.','Src 10.20.1.66  →  Dst 10.20.1.3'],
['gar','yde','R-GAR envoie le paquet sur son seul lien : vers Yaoundé.','Lien 10.20.1.140/30'],
['yde','bfs','R-YDE consulte sa table de routage et repart vers Bafoussam.','Lien 10.20.1.136/30'],
['yde','srv','Les services communs (DNS, DHCP, mail, web) sont au siège.','VLAN 20 et 30'],
['yde','fai','La seule sortie Internet part aussi du siège.','Route par défaut → 203.0.113.2']],h:390}],
['h','La topologie complète (cliquable)'],['w','topo'],['h','Les sites'],['html','<table><tr><th>Site</th><th>Utilisateurs</th><th>Rôle</th></tr><tr><td>Yaoundé</td><td>60</td><td>Centre, serveurs, DMZ, sortie FAI</td></tr><tr><td>Douala</td><td>90</td><td>Agence, VPN IPsec</td></tr><tr><td>Bafoussam</td><td>35</td><td>Agence, VPN bonus</td></tr><tr><td>Garoua</td><td>20</td><td>Agence</td></tr></table>'],
['h','Vérifie-toi'],['quiz',[
['Combien d’utilisateurs au total ?',['205','190','250'],'60 + 90 + 35 + 20 = 205.'],
['Inconvénient de l’étoile ?',['Le siège est un point critique','Il faut un câble entre chaque agence','OSPF ne fonctionne pas'],'Si R-YDE tombe, les agences ne se parlent plus.'],
['À quoi sert la DMZ ?',['Isoler le serveur web exposé du réseau interne','Distribuer les adresses','Chiffrer le trafic'],'Zone tampon filtrée par des règles.']]]]},

{id:'chef',n:'Ta partie',t:'Ta partie : pilotage et architecture',sub:'Planning, choix, passage oral',
idea:'Tu ouvres la soutenance : tu expliques <b>le besoin, l’architecture, le planning et les choix</b>. Tu as 3 min 20 s, diapos 1 à 3.',
blocks:[['h','Planning : prévu contre réel'],['w','gantt'],
['html','<div class="card"><b>Pourquoi un écart ?</b> La relecture du sujet a imposé une reprise (DMZ, VLSM, tests officiels, documentation). Les mesures réseau et Linux ont été menées en parallèle, d’où des jalons atteints plus tôt.<br><span class="mut">Le réel s’arrête au relevé du 15/12 : complète J3 et J4 avec ce que le groupe a vraiment fait.</span></div>'],
['h','Ressources'],['html','<table><tr><th>Matérielles</th><td>PC Windows, VM (cible 1 vCPU, 1 Go, 10 Go)</td></tr><tr><th>Réseau simulé</th><td>5 routeurs 2911, 4 switches 2960, 12 PC, 5 serveurs</td></tr><tr><th>Logicielles</th><td>Packet Tracer, draw.io, GanttProject, VirtualBox, Ubuntu, Apache2, OpenSSL, TShark</td></tr><tr><th>Humaines</th><td>6 membres, 6 passages de 3 min 20 s</td></tr></table>'],
['h','Les choix à défendre'],['html','<table><tr><th>Choix</th><th>Plutôt que</th><th>Pourquoi</th></tr><tr><td>Étoile</td><td>Maillage</td><td>Un lien par agence, contrôle centralisé</td></tr><tr><td>VLSM</td><td>Masque unique</td><td>Économise les adresses</td></tr><tr><td>OSPF</td><td>RIP, EIGRP</td><td>Standard ouvert, coût selon le débit</td></tr><tr><td>DHCP central + relais</td><td>Un serveur par agence</td><td>Un seul point d’administration</td></tr><tr><td>PAT</td><td>Une IP publique par PC</td><td>Une seule adresse partagée</td></tr><tr><td>VPN IPsec</td><td>Routage simple</td><td>Trafic chiffré sur le WAN</td></tr></table>'],
['h','Chronomètre ton passage'],['w','chrono'],
['h','Exercice'],['quiz',[
['Le jury demande : quelle différence entre prévisionnel et réel ?',['La relecture du sujet a ajouté une reprise, et certaines validations ont été avancées','Aucune, tout s’est passé comme prévu','Le projet a été abandonné puis repris'],'Sois honnête et précis sur les causes.'],
['Ton rôle produit quoi ?',['Planning, Gantt, rapport, recette, PowerPoint','Les ACL et le VPN','Les captures Wireshark seulement'],'C’est le rôle 1 du sujet.'],
['Qui peut être interrogé sur tout le projet ?',['Chaque membre, toi compris','Seulement le chef de projet','Personne'],'Le sujet le dit : interrogation individuelle sur tous les objectifs.']]]]},

{id:'vlsm',n:'VLSM',t:'Plan d’adressage VLSM',sub:'Le bon masque pour chaque réseau',
idea:'VLSM = des tailles de boîtes différentes. Recette : <b>hôtes × 1,25</b> (arrondi en haut), puis la plus petite puissance de 2 telle que <b>2ⁿ − 2</b> suffit. Préfixe = 32 − n.',
blocks:[['w','blocks'],
['html','<table><tr><th>Réseau</th><th>Besoin → avec marge</th><th>Bloc</th><th>Passerelle</th></tr><tr><td>Douala</td><td>90 → 113</td><td>10.20.0.0/25</td><td>.0.1</td></tr><tr><td>Yaoundé</td><td>60 → 75</td><td>10.20.0.128/25</td><td>.0.129</td></tr><tr><td>Bafoussam</td><td>35 → 44</td><td>10.20.1.0/26</td><td>.1.1</td></tr><tr><td>Garoua</td><td>20 → 25</td><td>10.20.1.64/27</td><td>.1.65</td></tr><tr><td>Serveurs</td><td>10 → 15</td><td>10.20.1.96/27</td><td>.1.97</td></tr><tr><td>DMZ</td><td>3 → 4</td><td>10.20.1.144/29</td><td>.1.145</td></tr><tr><td>Liens WAN</td><td>2</td><td>.132, .136, .140 en /30</td><td>—</td></tr></table>'],
['h','Entraîne-toi (exercices illimités)'],['w','vlsmgen'],
['h','Vérifie-toi'],['quiz',[
['Pourquoi pas un /26 pour Douala ?',['62 utilisables, il en faut 113','Un /26 n’existe pas','Il est réservé au WAN'],'Il faut un /25 : 126.'],
['Pourquoi /30 sur les liens WAN ?',['Exactement 2 adresses utiles','Pour aller plus vite','Imposé par DHCP'],'Une adresse par extrémité.'],
['Pourquoi retirer 2 adresses ?',['L’adresse réseau et la diffusion','La passerelle et le DNS','Les deux routeurs'],'Elles ne peuvent pas être données à un hôte.']]]]},

{id:'vlan',n:'VLAN',t:'VLAN et trunk 802.1Q',sub:'Séparer sur un même switch',
idea:'Un VLAN est un réseau séparé sur le même switch. Le <b>trunk</b> est le câble qui transporte plusieurs VLAN en collant une <b>étiquette</b> sur chaque trame.',
blocks:[['anim',{nodes:{pc:[80,150,'PC','VLAN 10'],web:[80,50,'WEB','VLAN 30'],sw:[320,100,'SW-YDE'],r:[560,100,'R-YDE','sous-interfaces']},links:[['pc','sw'],['web','sw'],['sw','r']],h:200,steps:[
['pc','sw','Le PC envoie une trame normale sur un port access.','Trame sans étiquette'],
['sw','r','Sur le trunk, le switch ajoute le tag du VLAN 10.','[802.1Q VLAN 10] + trame'],
['r','sw','Le routeur route vers la DMZ et renvoie avec le tag 30.','[802.1Q VLAN 30] + trame'],
['sw','web','Le switch retire le tag et livre au serveur web.','Trame sans étiquette']]}],
['html','<table><tr><th>VLAN</th><th>Usage</th><th>Ports SW-YDE</th></tr><tr><td>10</td><td>Utilisateurs</td><td>Fa0/1-2</td></tr><tr><td>20</td><td>Serveurs</td><td>Fa0/3-5</td></tr><tr><td>30</td><td>DMZ</td><td>Fa0/6</td></tr><tr><td>99</td><td>Gestion</td><td>Fa0/24</td></tr></table>'],
['code','! Switch\ninterface g0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30,99\ninterface fa0/6\n switchport mode access\n switchport access vlan 30\n spanning-tree portfast\n\n! Routeur (router-on-a-stick)\ninterface g0/0.30\n encapsulation dot1Q 30\n ip address 10.20.1.145 255.255.255.248'],
['h','Pratique'],['cli',[
['Affiche les VLAN et leurs ports.','sh(ow)? vlan( brief| br)?','show vlan brief'],
['Vérifie les trunks.','sh(ow)? int(erfaces?)? trunk','show interfaces trunk'],
['Mets le port en mode trunk.','switchport mode trunk','switchport mode trunk'],
['Sur la sous-interface, déclare le tag du VLAN 20.','encap(sulation)? dot1q 20','encapsulation dot1Q 20']]],
['quiz',[['Deux VLAN différents peuvent-ils se parler sans routeur ?',['Non, il faut un équipement de niveau 3','Oui, via le trunk','Oui, via PortFast'],'Ici R-YDE fait le routage inter-VLAN.']]]]},

{id:'dhcp',n:'DHCP',t:'DHCP centralisé et relais',sub:'DORA à travers le WAN',
idea:'Le PC n’a pas d’adresse : il crie dans son LAN. Le routeur entend et <b>relaie</b> au serveur du siège (<code>ip helper-address</code>).',
blocks:[['anim',{nodes:{pc:[80,100,'PC Garoua','sans IP'],r:[320,100,'R-GAR','relais .1.65'],s:[560,100,'DHCP','10.20.1.99']},links:[['pc','r'],['r','s']],h:170,steps:[
['pc','r','D — Discover : « Y a-t-il un serveur ? » (diffusion)','0.0.0.0 → 255.255.255.255  UDP 68→67'],
['r','s','Le relais transforme la diffusion en envoi direct.','relais 10.20.1.65 → serveur 10.20.1.99'],
['s','r','O — Offer : le serveur choisit le pool GAR grâce à l’adresse du relais (.65).','Offre 10.20.1.66/27'],
['pc','s','R — Request : « Je prends cette adresse. »','via le relais'],
['s','pc','A — ACK : bail accordé, avec passerelle et DNS.','IP .66, GW .65, DNS 10.20.1.98']]}],
['code','interface g0/0.10\n encapsulation dot1Q 10\n ip address 10.20.1.65 255.255.255.224\n ip helper-address 10.20.1.99'],
['h','Pratique'],['cli',[
['Sur un PC : demande une nouvelle adresse.','ipconfig /renew','ipconfig /renew'],
['Sur le routeur : relaie vers le serveur DHCP.','ip helper-address 10\\.20\\.1\\.99','ip helper-address 10.20.1.99']]],
['quiz',[
['Que signifie DORA ?',['Discover, Offer, Request, ACK','DNS, OSPF, Route, ACL','Data, Open, Reply, Access'],'Les quatre messages.'],
['Pourquoi un relais ?',['Une diffusion ne traverse pas un routeur','Le DHCP est chiffré','Pour économiser des adresses'],'Sans helper-address, la demande meurt dans le LAN.']]]]},

{id:'ospf',n:'OSPF',t:'Routage OSPF',sub:'Les routeurs apprennent les routes',
idea:'Les routeurs se présentent (<b>Hello</b>), échangent leur carte, puis chacun calcule le meilleur chemin. Aucune route à taper à la main entre les agences.',
blocks:[['anim',{nodes:STAR,links:SL,steps:[
['yde','dla','Hello envoyé sur le lien série.','Toutes les 10 s, mort après 40 s'],
['dla','yde','Douala répond : voisinage établi.','Router-ID 1.1.1.2'],
['bfs','yde','Échange de la base d’état de liens.','10.20.1.0/26, 10.20.1.176/29'],
['gar','yde','Les trois voisins atteignent l’état FULL.','show ip ospf neighbor'],
['yde','gar','Le siège diffuse aussi la route par défaut.','default-information originate']]}],
['code','router ospf 1\n router-id 1.1.1.1\n network 10.20.0.0 0.0.255.255 area 0\n passive-interface default\n no passive-interface s0/0/0\n no passive-interface s0/0/1\n no passive-interface s0/1/0\n default-information originate'],
['html','<table><tr><th></th><th>RIP v2</th><th>OSPF</th><th>EIGRP</th></tr><tr><td>Choisit selon</td><td>Nombre de sauts</td><td>Coût (débit)</td><td>Débit + délai</td></tr><tr><td>Distance admin.</td><td>120</td><td>110</td><td>90</td></tr><tr><td>Nature</td><td>Standard</td><td>Standard ouvert</td><td>Surtout Cisco</td></tr></table><p>Lire <code>[110/65]</code> : 110 = distance administrative, 65 = coût (64 lien série + 1 LAN).</p>'],
['h','Pratique'],['cli',[
['Affiche les voisins OSPF.','sh(ow)? ip ospf nei(ghbor)?','show ip ospf neighbor'],
['Affiche seulement les routes OSPF.','sh(ow)? ip route ospf','show ip route ospf'],
['Masque inverse : annonce 10.20.0.0/16 en zone 0.','network 10\\.20\\.0\\.0 0\\.0\\.255\\.255 area 0','network 10.20.0.0 0.0.255.255 area 0']]],
['quiz',[
['À quoi sert passive-interface default ?',['Ne pas envoyer de Hello sur les LAN','Couper les interfaces','Désactiver OSPF'],'On réactive seulement les liens série.'],
['Masque inverse de /16 ?',['0.0.255.255','255.255.0.0','0.0.0.255'],'255.255.255.255 moins le masque.']]]]},

{id:'pat',n:'PAT',t:'PAT et accès Internet',sub:'Une adresse publique pour tous',
idea:'Comme un standard téléphonique : tous les PC sortent avec <b>une seule adresse publique</b>, le numéro de port permet de retrouver qui a appelé.',
blocks:[['anim',{nodes:{pc:[70,100,'PC Garoua','10.20.1.66'],r:[320,100,'R-YDE','PAT'],w:[570,100,'WEB-FAI','198.51.100.2']},links:[['pc','r'],['r','w']],h:170,steps:[
['pc','r','Le PC envoie avec son adresse privée.','10.20.1.66:1027 → 198.51.100.2:80'],
['r','w','Le routeur remplace la source et note la correspondance.','203.0.113.1:1027 → 198.51.100.2:80'],
['w','r','Le serveur répond à l’adresse publique.','198.51.100.2:80 → 203.0.113.1:1027'],
['r','pc','Le routeur consulte sa table et rend au bon PC.','198.51.100.2:80 → 10.20.1.66:1027']]}],
['code','ip route 0.0.0.0 0.0.0.0 203.0.113.2\naccess-list 1 permit 10.20.0.0 0.0.255.255\nip nat inside source list 1 interface g0/1 overload\n! + "ip nat inside" côté privé, "ip nat outside" sur g0/1'],
['h','Pratique'],['cli',[['Affiche les traductions.','sh(ow)? ip nat trans(lations)?','show ip nat translations']]],
['quiz',[['Quel mot-clé transforme le NAT en PAT ?',['overload','outside','inside'],'overload = plusieurs sessions sur une adresse.']]]]},

{id:'secu',n:'SSH et ACL',t:'SSH et filtrage ACL',sub:'Qui a le droit de faire quoi',
idea:'Une ACL est une liste lue <b>de haut en bas</b>. La première règle qui correspond décide. Une agence n’atteint au siège que les services prévus. SSH chiffre l’administration, Telnet non.',
blocks:[['h','Simulateur : envoie un paquet'],['w','acl'],
['code','! SSH v2\nip domain-name cep.local\nusername admin privilege 15 secret <SECRET>\ncrypto key generate rsa   ! 1024 bits\nip ssh version 2\nline vty 0 4\n login local\n transport input ssh\n\n! Application d’une ACL\ninterface s0/1/0\n ip access-group 103 in'],
['html','<div class="card"><b>Limite à connaître :</b> ces ACL sans état bloquent aussi les <b>réponses</b> des agences vers un PC utilisateur du siège (hors exceptions). Si le jury tente un ping du siège vers une agence, attends-toi à un échec et explique-le.<br><b>Pare-feu :</b> dans la maquette, ce sont les ACL de R-YDE qui jouent ce rôle.</div>'],
['h','Pratique'],['cli',[
['Affiche les ACL et leurs compteurs.','sh(ow)? (ip )?access-lists?','show access-lists'],
['N’autoriser que SSH sur les lignes VTY.','transport input ssh','transport input ssh'],
['Applique l’ACL 101 en entrée.','ip access-group 101 in','ip access-group 101 in']]],
['quiz',[
['Que se passe-t-il si aucune règle ne correspond ?',['Le paquet est refusé','Le paquet passe','Le routeur redémarre'],'Refus implicite en fin d’ACL.'],
['Garoua → HTTP (80) sur la DMZ ?',['Refusé : seul le port 443 est ouvert','Autorisé','Redirigé par le routeur'],'Essaie dans le simulateur.'],
['Pourquoi interdire Telnet ?',['Il envoie le mot de passe en clair','Il est trop lent','Il n’existe plus'],'SSH chiffre la session.']]]]},

{id:'vpn',n:'VPN IPsec',t:'VPN IPsec Siège–Douala',sub:'Un tunnel chiffré',
idea:'On met le paquet privé dans une <b>enveloppe scellée</b>. Sur le WAN, on ne voit que les adresses des deux routeurs.',
blocks:[['anim',{nodes:{pc:[60,100,'PC Douala','10.20.0.2'],d:[230,100,'R-DLA','.134'],y:[410,100,'R-YDE','.133'],s:[580,100,'Siège','10.20.1.97']},links:[['pc','d'],['d','y'],['y','s']],h:170,steps:[
['pc','d','Le paquet part en clair dans le LAN.','10.20.0.2 → 10.20.1.97 (ICMP)'],
['d','y','Phase 1 (IKE/ISAKMP) : les routeurs s’authentifient avec la clé partagée.','UDP 500 · AES, SHA, groupe 2 → QM_IDLE'],
['d','y','Phase 2 : le paquet est chiffré et encapsulé en ESP.','[10.20.1.134 → 10.20.1.133 | ESP | ▒▒▒▒▒▒▒▒]'],
['y','s','R-YDE déchiffre et livre le paquet d’origine.','10.20.0.2 → 10.20.1.97']]}],
['code','access-list 120 permit ip 10.20.0.0 0.0.0.127 10.20.1.96 0.0.0.31  ! trafic à chiffrer\ncrypto isakmp policy 10\n encryption aes\n hash sha\n authentication pre-share\n group 2\ncrypto isakmp key <CLE> address 10.20.1.133\ncrypto ipsec transform-set CEPSET esp-aes esp-sha-hmac\ncrypto map CEPMAP 10 ipsec-isakmp\n set peer 10.20.1.133\n set transform-set CEPSET\n match address 120\ninterface s0/0/0\n crypto map CEPMAP'],
['h','Pratique'],['cli',[
['Vérifie la phase 1.','sh(ow)? crypto isakmp sa','show crypto isakmp sa'],
['Vérifie les compteurs encaps/decaps.','sh(ow)? crypto ipsec sa','show crypto ipsec sa']]],
['quiz',[
['Comment prouver que ça chiffre ?',['Compteurs encaps/decaps qui montent et paquets ESP','Le ping répond','Le lien est up'],'Un ping réussi ne prouve pas le chiffrement.'],
['Que signifie QM_IDLE ?',['La phase 1 est établie et au repos','Le tunnel est en panne','La clé est fausse'],'C’est l’état normal.'],
['L’ACL 120 des deux routeurs doit être…',['En miroir','Identique','Vide'],'Source et destination inversées.']]]]},

{id:'svc',n:'DNS et mail',t:'DNS, web et messagerie',sub:'Les services du siège',
idea:'Le DNS est l’<b>annuaire</b> (nom → adresse). <b>SMTP envoie</b> le courrier, <b>POP3 le relève</b>.',
blocks:[['anim',{nodes:{g:[80,150,'PC Garoua'],d:[560,150,'PC Douala'],dns:[200,45,'DNS','.1.98'],m:[320,150,'MAIL','.1.100'],w:[460,45,'WEB-DMZ','.1.146']},links:[['g','dns'],['g','m'],['m','d'],['g','w']],h:200,steps:[
['g','dns','Quelle est l’adresse de intranet.cep.local ?','DNS · UDP 53'],
['dns','g','C’est 10.20.1.146.','Réponse DNS'],
['g','w','Le PC ouvre le portail.','HTTPS · TCP 443'],
['g','m','Envoi d’un courriel.','SMTP · TCP 25'],
['m','d','Douala relève sa boîte.','POP3 · TCP 110']]}],
['h','Carte des services'],['html','<table><tr><th>Service</th><th>Transport / port</th><th>Couche OSI</th><th>TCP/IP</th></tr><tr><td>DNS</td><td>UDP/TCP 53</td><td>7</td><td>Application</td></tr><tr><td>DHCP</td><td>UDP 67/68</td><td>7</td><td>Application</td></tr><tr><td>HTTP / HTTPS</td><td>TCP 80 / 443</td><td>7 (TLS : 6 par convention)</td><td>Application</td></tr><tr><td>SMTP / POP3</td><td>TCP 25 / 110</td><td>7</td><td>Application</td></tr><tr><td>SSH</td><td>TCP 22</td><td>7</td><td>Application</td></tr><tr><td>OSPF</td><td>IP protocole 89</td><td>3</td><td>Internet</td></tr><tr><td>ESP</td><td>IP protocole 50</td><td>3</td><td>Internet</td></tr></table>'],
['h','Pratique'],['cli',[['Teste la résolution du portail.','nslookup intranet\\.cep\\.local','nslookup intranet.cep.local']]],
['quiz',[['Quel protocole envoie le courrier ?',['SMTP','POP3','DNS'],'POP3 sert à le récupérer.']]]]},

{id:'tls',n:'HTTPS',t:'Apache, HTTPS et Wireshark',sub:'Clair contre chiffré',
idea:'HTTP est une <b>carte postale</b>, HTTPS une <b>lettre scellée</b>. Le certificat prouve l’identité du serveur, puis les données sont chiffrées.',
blocks:[['anim',{nodes:{c:[100,100,'Client','curl'],s:[540,100,'Apache2','intranet.cep.local']},links:[['c','s']],h:170,steps:[
['c','s','HTTP : la requête est lisible dans Wireshark.','GET / HTTP/1.1'],
['s','c','Apache redirige désormais vers HTTPS.','301 · Location: https://intranet.cep.local/'],
['c','s','TCP s’ouvre sur 443, puis ClientHello.','SYN, puis versions et suites proposées'],
['s','c','ServerHello et certificat.','CN=intranet.cep.local (autosigné)'],
['c','s','Échange de clés, puis Change Cipher Spec.','On passe au mode chiffré'],
['s','c','La page arrive chiffrée.','TLS Application Data ▒▒▒▒▒▒']]}],
['code','openssl req -x509 -nodes -days 30 -newkey rsa:2048 \\\n -keyout cep.key -out cep.crt -subj "/CN=intranet.cep.local" \\\n -addext "subjectAltName=DNS:intranet.cep.local"\na2enmod ssl && a2ensite cep && systemctl restart apache2\n\n# dans le VirtualHost *:80\nRedirect permanent / https://intranet.cep.local/'],
['h','Pratique'],['cli',[
['Filtre Wireshark : le ClientHello.','tls\\.handshake\\.type ?== ?1','tls.handshake.type == 1'],
['Filtre Wireshark : les requêtes HTTP.','http\\.request','http.request'],
['Vérifie la configuration Apache.','(sudo )?apache2?ctl configtest','apache2ctl configtest']]],
['quiz',[
['Que reste-t-il visible en HTTPS ?',['Les adresses IP et les ports','Le contenu de la page','Le mot de passe'],'TLS protège les données, pas les en-têtes IP/TCP.'],
['Code d’une redirection permanente ?',['301','200','404'],'200 = OK.'],
['Pourquoi le navigateur se méfie du certificat ?',['Il est autosigné','Il est en HTTP','Le port est faux'],'Aucune autorité reconnue ne l’a signé.']]]]},

{id:'jury',n:'Jury',t:'Prêt pour le jury',sub:'Questions, dépannage, à corriger',
idea:'20 min de présentation et démo, puis <b>30 min de questions</b> avec manipulations en direct. Réponds court : <b>quoi, pourquoi, comment je le prouve</b>.',
blocks:[['h','Cartes de questions'],['w','cards'],
['h','Dépannage : quel premier réflexe ?'],['quiz',[
['Un PC d’agence reçoit 169.254.x.x.',['Vérifier VLAN, helper-address et ACL UDP 67','Changer le certificat','Redémarrer le FAI'],'Il n’a pas obtenu de bail.'],
['Aucun voisin OSPF.',['show ip interface brief, puis passive-interface et zone','Vider le DNS','Recréer les VLAN'],'D’abord le lien, puis OSPF.'],
['Le ping vers une IP marche, pas vers le nom.',['Le DNS','Le routage','Le câble'],'La connectivité est bonne, la résolution échoue.'],
['Le VPN ne monte pas.',['Comparer clé, pair, politique et ACL miroir','Changer les VLAN','Désactiver SSH'],'Les deux extrémités doivent concorder.']]],
['h','À corriger dans le dossier'],['html','<div class="card"><ul><li>Retrouver <b>CEP-Bonus.pkt</b>, sinon le recréer avec Cisco/VPN-*-Bonus.txt.</li><li><b>Gantt</b> ajouté au rapport (page 4 bis) et en diapo 3 : faire valider J3 et J4 par le groupe.</li><li>Joindre les vrais <code>show running-config</code>.</li><li>Refaire la capture <b>OSPF</b> (antérieure à la migration VLAN).</li><li>Tester sous <b>Packet Tracer 8.x</b>.</li></ul></div>']]}
];
const JURY=[
['Pourquoi une topologie en étoile ?','Un seul lien par agence et un contrôle centralisé au siège. Limite : le siège est un point critique.'],
['Comment as-tu planifié le projet ?','Quatre jalons d’un jour (GanttProject). La relecture du sujet a imposé une reprise, et des mesures ont été menées en parallèle.'],
['Comment calcules-tu le masque de Douala ?','90 × 1,25 = 113 hôtes ; 2^7 − 2 = 126, donc /25.'],
['Pourquoi OSPF plutôt que RIP ?','Il choisit selon le coût (débit) et non le nombre de sauts, et converge plus vite.'],
['Que veut dire l’état FULL ?','Les deux voisins ont synchronisé leur base d’état de liens.'],
['Rôle de ip helper-address ?','Relayer la diffusion DHCP du LAN vers le serveur 10.20.1.99.'],
['Différence entre port access et trunk ?','Access : un seul VLAN sans étiquette. Trunk : plusieurs VLAN étiquetés 802.1Q.'],
['Pourquoi des sous-interfaces ?','Une interface physique fait passerelle pour plusieurs VLAN.'],
['Que fait le PAT ?','Il traduit les adresses privées en 203.0.113.1 et distingue les sessions par le port.'],
['Où est le pare-feu ?','Le rôle de filtrage est tenu par les ACL de R-YDE ; le schéma draw.io le représente devant la DMZ.'],
['Phase 1 et phase 2 d’IPsec ?','Phase 1 : authentification et canal sécurisé (ISAKMP). Phase 2 : SA IPsec qui chiffre les données en ESP.'],
['Différence entre HTTP et HTTPS dans la capture ?','En HTTP on lit le GET et la page. En HTTPS on voit le handshake TLS puis des données illisibles.'],
['SMTP ou POP3 ?','SMTP envoie (TCP 25), POP3 récupère (TCP 110).'],
['Que prouve un ping réussi ?','La connectivité ICMP seulement, ni le service applicatif ni le chiffrement.'],
['Que se passe-t-il si le lien Siège–Douala tombe ?','Douala perd DHCP, DNS, mail et Internet. Amélioration possible : second lien avec route statique flottante.']];
