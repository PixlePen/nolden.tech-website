window.NOLDEN_GUIDES=[
  {
    "id": "apache-debian",
    "category": "server",
    "title": "Apache Webserver unter Debian einrichten",
    "content": "<p>Ein kompakter Einstieg in Apache unter Debian. Die Schritte sind bewusst so aufgebaut, dass zuerst der Dienst geprüft und erst danach die Umgebung erweitert wird.</p>\n<h4>1. Pakete aktualisieren und Apache installieren</h4>\n<pre><code>sudo apt update\nsudo apt install apache2</code></pre>\n<p>Danach den Dienst prüfen:</p>\n<pre><code>systemctl status apache2 --no-pager\nss -ltnp | grep ':80'</code></pre>\n<h4>2. Firewall nur passend zur bestehenden Umgebung ändern</h4>\n<p>Wenn UFW bereits aktiv ist, kann das Apache-Profil freigegeben werden. Eine Firewall nicht blind aktivieren, bevor der eigene SSH-Zugang berücksichtigt wurde.</p>\n<pre><code>sudo ufw status\nsudo ufw app list\nsudo ufw allow 'Apache Full'</code></pre>\n<h4>3. VirtualHost anlegen</h4>\n<pre><code>sudo install -d -o www-data -g www-data /var/www/example\nsudo nano /etc/apache2/sites-available/example.conf</code></pre>\n<pre><code>&lt;VirtualHost *:80&gt;\n    ServerName example.invalid\n    DocumentRoot /var/www/example\n    ErrorLog /var/log/apache2/example-error.log\n    CustomLog /var/log/apache2/example-access.log combined\n&lt;/VirtualHost&gt;</code></pre>\n<p>Konfiguration prüfen, Seite aktivieren und erst dann neu laden:</p>\n<pre><code>sudo a2ensite example.conf\nsudo apache2ctl configtest\nsudo systemctl reload apache2</code></pre>\n<p>Für eine öffentlich erreichbare Website anschließend TLS einrichten und die Domain korrekt auflösen lassen.</p>",
    "reviewed": "04.10.2026",
    "summary": "Apache unter Debian sauber installieren, VirtualHost prüfen und Firewall-Regeln ohne unnötiges Aussperr-Risiko setzen."
  },
  {
    "id": "ssh-security",
    "category": "security",
    "title": "SSH-Zugriff absichern",
    "content": "<p>SSH-Härtung beginnt nicht mit einem exotischen Port, sondern mit starken Schlüsseln, minimalen Berechtigungen und einem sicheren Änderungsablauf. Ein anderer Port reduziert hauptsächlich Log-Rauschen und ersetzt keine Authentisierung.</p>\n<h4>1. Schlüssel erzeugen und testen</h4>\n<pre><code>ssh-keygen -t ed25519\nssh-copy-id benutzer@server</code></pre>\n<p>Den Schlüssel-Login in einem zweiten Terminal testen, bevor Passwort-Login abgeschaltet wird.</p>\n<h4>2. OpenSSH-Konfiguration</h4>\n<p>Je nach Distribution kann die Konfiguration direkt in <code>/etc/ssh/sshd_config</code> oder über eine Datei unter <code>/etc/ssh/sshd_config.d/</code> erfolgen.</p>\n<pre><code>PermitRootLogin no\nPubkeyAuthentication yes\nPasswordAuthentication no</code></pre>\n<p>Vor einem Reload immer die Syntax prüfen:</p>\n<pre><code>sudo sshd -t\nsudo systemctl reload ssh</code></pre>\n<h4>3. Firewall & Brute-Force-Schutz</h4>\n<p>Firewall-Regeln zuerst ergänzen und erst danach alte Regeln entfernen. Ein alternativer Port ist optional. Fail2Ban kann bei öffentlich erreichbaren Hosts zusätzlich helfen, ersetzt aber keine Schlüssel und Updates.</p>\n<pre><code>sudo apt install fail2ban\nsudo systemctl enable --now fail2ban</code></pre>\n<div class=\"guide-warning\"><strong>Wichtig:</strong> Die bestehende SSH-Sitzung geöffnet lassen, bis ein neuer Login erfolgreich getestet wurde.</div>",
    "reviewed": "04.10.2026",
    "summary": "SSH mit Schlüsseln, deaktiviertem Root-Login und sicherem Testablauf härten – ohne sich selbst auszusperren."
  },
  {
    "id": "windows-user-management",
    "category": "windows",
    "title": "Benutzerverwaltung unter Windows Server",
    "content": "<p>Anleitung zum Anlegen und Verwalten von Benutzerkonten und Gruppen in einer Windows Server Active Directory Umgebung. Dies ist eine Kernaufgabe für jeden Fachinformatiker für Systemintegration.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>Ein Windows Server (z. B. 2022/2025) mit installierter AD DS-Rolle</li>\n            <li>Admin-Rechte auf dem Domain Controller</li>\n            <li>Grundkenntnisse der Active Directory-Struktur</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Active Directory-Benutzer und -Computer öffnen:</strong>\n                <p>Zentrales Tool für die Verwaltung.</p>\n                <ul>\n                    <li>Öffne den <strong>Server-Manager</strong> > <strong>Tools</strong>.</li>\n                    <li>Alternativ: <code>Win + R</code> drücken, <code>dsa.msc</code> eingeben und Enter drücken.</li>\n                </ul>\n            </li>\n            <li><strong>Neue Organisationseinheit (OU) erstellen:</strong>\n                <p>Zur besseren Strukturierung (empfohlen).</p>\n                <ul>\n                    <li>Rechtsklick auf die Domain > <strong>Neu</strong> > <strong>Organisationseinheit</strong>.</li>\n                    <li>Name vergeben (z.B. \"IT-Abteilung\") und mit OK bestätigen.</li>\n                </ul>\n            </li>\n            <li><strong>Neuen Benutzer anlegen:</strong>\n                <ul>\n                    <li>Rechtsklick in die Ziel-OU > <strong>Neu</strong> > <strong>Benutzer</strong>.</li>\n                    <li>Pflichtfelder ausfüllen (Vorname, Nachname, Anmeldename).</li>\n                    <li>Passwort festlegen und Optionen wählen (z.B. <em>\"Benutzer muss Kennwort bei der nächsten Anmeldung ändern\"</em>).</li>\n                </ul>\n            </li>\n            <li><strong>Benutzereigenschaften bearbeiten:</strong>\n                <p>Rechtsklick auf den Benutzer > <strong>Eigenschaften</strong>. Wichtige Tabs:</p>\n                <ul>\n                    <li><strong>Konto:</strong> Anmeldezeiten und Konten-Optionen.</li>\n                    <li><strong>Mitglied von:</strong> Zuweisung zu Sicherheitsgruppen.</li>\n                    <li><strong>Profil:</strong> Pfade für Benutzerprofile oder Anmeldeskripte.</li>\n                </ul>\n            </li>\n            <li><strong>Neue Gruppe erstellen:</strong>\n                <ul>\n                    <li>Rechtsklick in die OU > <strong>Neu</strong> > <strong>Gruppe</strong>.</li>\n                    <li>Gruppenbereich (meist \"Global\") und Typ (meist \"Sicherheit\") wählen.</li>\n                    <li>Mitglieder hinzufügen: Rechtsklick auf Gruppe > <strong>Eigenschaften</strong> > <strong>Mitglieder</strong> > <strong>Hinzufügen</strong>.</li>\n                </ul>\n            </li>\n            <li><strong>Berechtigungen zuweisen (Beispiel Dateifreigabe):</strong>\n                <ul>\n                    <li>Ordner-Eigenschaften öffnen > Tab <strong>Sicherheit</strong>.</li>\n                    <li>Über <strong>Bearbeiten</strong> > <strong>Hinzufügen</strong> die Gruppe/Benutzer suchen.</li>\n                    <li>Berechtigungen (Vollzugriff, Ändern, Lesen) entsprechend vergeben.</li>\n                </ul>\n            </li>\n        </ol>\n        <p>> STATUS: Benutzerverwaltung erfolgreich durchgeführt. Die AD-Infrastruktur ist bereit.</p>",
    "reviewed": "04.10.2026",
    "summary": "Benutzer, OUs und Gruppen in Active Directory nachvollziehbar verwalten und Berechtigungen gruppenbasiert vergeben."
  },
  {
    "id": "linux-network-troubleshooting",
    "category": "network",
    "title": "Netzwerkkonfiguration & Troubleshooting Linux",
    "content": "<p>Beim Netzwerk-Troubleshooting lohnt sich eine feste Reihenfolge: Link und Adresse, Routing, Namensauflösung, Port/Service und erst danach Konfigurationsänderungen.</p>\n<h4>Read-only-Prüfungen</h4>\n<pre><code>ip -br link\nip -br address\nip route\nip neigh\nss -tulpn</code></pre>\n<p>Erreichbarkeit und DNS getrennt testen:</p>\n<pre><code>ping -c 3 1.1.1.1\ngetent hosts example.org\nresolvectl status 2&gt;/dev/null || cat /etc/resolv.conf</code></pre>\n<p>Für einen bestimmten Zielhost ist die tatsächlich gewählte Route besonders hilfreich:</p>\n<pre><code>ip route get 1.1.1.1</code></pre>\n<h4>Temporäre Änderungen</h4>\n<p><code>ip address add</code> und <code>ip route</code> verändern den laufenden Zustand, sind aber nach einem Neustart nicht dauerhaft. Vorher die bestehende Konfiguration notieren.</p>\n<h4>Dauerhafte Konfiguration</h4>\n<p>Die Methode hängt von Distribution und Netzwerk-Stack ab: Ubuntu nutzt häufig Netplan, Debian klassisch <code>/etc/network/interfaces</code> oder NetworkManager/systemd-networkd, andere Distributionen wiederum andere Werkzeuge. Deshalb nicht blind ein Netplan-Beispiel auf jedes Linux übertragen.</p>",
    "reviewed": "04.10.2026",
    "summary": "Linux-Netzwerkfehler schichtweise prüfen: Interface, Route, DNS, Ports und erst danach Konfiguration ändern."
  },
  {
    "id": "virtualization-docker",
    "category": "virtualization",
    "title": "Virtualisierung verstehen: VM vs. Container & Docker-Grundlagen",
    "content": "<p>Virtuelle Maschinen emulieren vollständige Rechner mit eigenem Kernel; Container teilen sich dagegen den Kernel des Hosts und isolieren Prozesse. Beide Ansätze lösen unterschiedliche Probleme.</p>\n<h4>VM-Grundlagen</h4>\n<ul><li>Hardware-Virtualisierung (Intel VT-x/AMD-V) im UEFI aktivieren.</li><li>CPU, RAM und Storage bewusst zuweisen.</li><li>Snapshots nicht mit Backups verwechseln.</li></ul>\n<h4>Docker installieren</h4>\n<p>Docker-Pakete und Installationswege ändern sich. Für aktuelle Systeme deshalb die offizielle Docker-Dokumentation für die jeweilige Distribution verwenden: <a href=\"https://docs.docker.com/engine/install/\" target=\"_blank\" rel=\"noopener noreferrer\">docs.docker.com/engine/install</a>.</p>\n<h4>Erste ungefährliche Tests</h4>\n<pre><code>docker version\ndocker run --rm hello-world\ndocker run --name web-test -p 127.0.0.1:8080:80 -d nginx:alpine\ndocker ps</code></pre>\n<p>Testcontainer wieder entfernen:</p>\n<pre><code>docker rm -f web-test</code></pre>\n<p>Ports zunächst nur an Loopback binden, wenn der Dienst nicht aus dem Netz erreichbar sein soll.</p>",
    "reviewed": "04.10.2026",
    "summary": "VMs und Container unterscheiden und erste Docker-Container kontrolliert starten – ohne veraltete Installationsrezepte."
  },
  {
    "id": "rsync-backup-strategy",
    "category": "backup",
    "title": "Daten-Backups mit rsync unter Linux",
    "content": "<p><code>rsync</code> ist hervorragend für Dateikopien und Synchronisation. Eine Synchronisation ist aber noch kein vollständiges Backup: Versionierung, Offline-Kopie und Restore-Test gehören zum Konzept.</p>\n<h4>1. Erst Dry-Run</h4>\n<pre><code>rsync -aHAXvn /quelle/ /backup/ziel/</code></pre>\n<p>Erst wenn Quelle, Ziel und Ausgabe stimmen, <code>-n</code> entfernen.</p>\n<pre><code>rsync -aHAXv /quelle/ /backup/ziel/</code></pre>\n<h4>2. Vorsicht mit --delete</h4>\n<div class=\"guide-warning guide-danger\"><strong>Risiko:</strong> <code>--delete</code> löscht im Ziel Dateien, die in der Quelle nicht mehr vorhanden sind. Bei vertauschten Pfaden oder unerwartet leerer Quelle kann das ein Backup beschädigen. Immer zuerst mit <code>--dry-run</code> prüfen.</div>\n<pre><code>rsync -aHAXvn --delete /quelle/ /backup/ziel/</code></pre>\n<h4>3. Remote über SSH</h4>\n<pre><code>rsync -aHAXv -e ssh /quelle/ backupuser@backupserver:/ziel/</code></pre>\n<h4>4. Backup-Qualität</h4>\n<ul><li>Backups automatisieren, aber Fehler sichtbar machen.</li><li>Mindestens eine unabhängige/offline Kopie vorhalten.</li><li>Restore regelmäßig testen.</li><li>Snapshots und Synchronisation nicht als alleinige 3-2-1-Strategie missverstehen.</li></ul>",
    "reviewed": "04.10.2026",
    "summary": "rsync sicher für Kopien und Snapshots einsetzen – mit Dry-Run, klarer Delete-Warnung und Restore-Denken."
  },
  {
    "id": "python-automation",
    "category": "automation",
    "title": "Automatisierung mit Python-Skripten",
    "content": "<p>Python ist eine der vielseitigsten Skriptsprachen für die Systemadministration. Es eignet sich hervorragend für Aufgaben von einfachen Dateimanipulationen bis zur Verwaltung komplexer Netzwerke.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>System mit Python 3.x</li>\n            <li>Terminalzugriff & Texteditor</li>\n            <li>Grundkenntnisse der Python-Syntax</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Python installieren:</strong>\n                <p>Auf Debian/Ubuntu:</p>\n                <pre><code>sudo apt update && sudo apt install python3 python3-pip -y</code></pre>\n            </li>\n            <li><strong>Skript-Header & Importe:</strong>\n                <p>Erstelle <code>file_manager.py</code> mit notwendigen Modulen:</p>\n                <pre><code>#!/usr/bin/env python3\\nimport os\\nimport shutil\\nimport datetime</code></pre>\n            </li>\n            <li><strong>Nützliche Funktionen definieren:</strong>\n                <p>Beispiele für Verzeichnis- und Dateimanagement:</p>\n                <pre><code>def create_directory(path):\\n    if not os.path.exists(path):\\n        os.makedirs(path)\\n\\ndef copy_file(source, dest):\\n    shutil.copy(source, dest)</code></pre>\n            </li>\n            <li><strong>Hauptlogik (Beispiel):</strong>\n                <p>Automatisierter Ablauf von Ordnererstellung bis Backup:</p>\n                <pre><code>if __name__ == \"__main__\":\\n    base_dir = \"temp_files\"\\n    create_directory(base_dir)\\n    \\n    with open(os.path.join(base_dir, \"test.txt\"), \"w\") as f:\\n        f.write(\"Automatisierter Testinhalt\")\\n    \\n    print(f\"Inhalt von {base_dir}: {os.listdir(base_dir)}\")</code></pre>\n            </li>\n            <li><strong>Skript ausführen:</strong>\n                <p>Datei ausführbar machen und starten:</p>\n                <pre><code>chmod +x file_manager.py\\n./file_manager.py</code></pre>\n            </li>\n        </ol>\n        <p>> STATUS: Python-Umgebung bereit für komplexe Automatisierungs-Tasks.</p>",
    "reviewed": "04.10.2026",
    "summary": "Kleine Python-Skripte für wiederkehrende Admin-Aufgaben strukturiert und nachvollziehbar aufbauen."
  },
  {
    "id": "dhcp-debian-setup",
    "category": "network",
    "title": "DHCP-Server unter Debian einrichten",
    "content": "<p>Ein DHCP-Server verteilt Netzwerkkonfiguration automatisch. Im gleichen Layer-2-Netz sollten nicht unkoordiniert mehrere DHCP-Server antworten.</p>\n<div class=\"guide-warning guide-danger\"><strong>Lab-Hinweis:</strong> Einen Test-DHCP-Server nur in einem isolierten VLAN/virtuellen Netz aktivieren oder den vorhandenen DHCP-Dienst bewusst ablösen. Sonst erhalten Clients möglicherweise falsche Gateways oder DNS-Server.</div>\n<h4>1. Paket installieren</h4>\n<pre><code>sudo apt update\nsudo apt install isc-dhcp-server</code></pre>\n<p>Auf aktuellen Distributionen können alternative DHCP-Implementierungen sinnvoller sein; vor Neuaufbau die Paket- und Herstellerdokumentation prüfen.</p>\n<h4>2. Beispiel für ein isoliertes Lab-Netz</h4>\n<pre><code>subnet 192.168.50.0 netmask 255.255.255.0 {\n  range 192.168.50.100 192.168.50.199;\n  option routers 192.168.50.1;\n  option domain-name-servers 192.168.50.1;\n}</code></pre>\n<h4>3. Vor dem Start prüfen</h4>\n<pre><code>sudo dhcpd -t -cf /etc/dhcp/dhcpd.conf\nsudo systemctl status isc-dhcp-server --no-pager</code></pre>\n<p>Firewall, Interface-Bindung und VLAN-Zuordnung müssen zur realen Umgebung passen.</p>",
    "reviewed": "04.10.2026",
    "summary": "DHCP im Lab sauber planen: Adressbereich, Gateway, DNS und vor allem Konflikte mit vorhandenen DHCP-Servern vermeiden."
  },
  {
    "id": "dns-bind9-setup",
    "category": "network",
    "title": "DNS-Server (Bind9) unter Debian einrichten",
    "content": "<p>DNS ist kritisch für fast jeden Infrastruktur-Dienst. Vor der Konfiguration festlegen, ob der Server autoritativ für eigene Zonen, rekursiver Resolver oder beides in klar begrenzten Netzen sein soll.</p>\n<h4>Installation und Prüfung</h4>\n<pre><code>sudo apt update\nsudo apt install bind9 bind9-utils\nnamed-checkconf</code></pre>\n<h4>Zone prüfen</h4>\n<p>Nach dem Anlegen einer Zone immer Syntax und Zonendatei testen:</p>\n<pre><code>named-checkzone example.internal /etc/bind/db.example.internal\nsudo systemctl reload bind9</code></pre>\n<h4>Abfragen testen</h4>\n<pre><code>dig @127.0.0.1 example.internal A\ndig @127.0.0.1 example.org A</code></pre>\n<div class=\"guide-warning\"><strong>Sicherheit:</strong> Einen rekursiven Resolver nicht unbeschränkt aus dem Internet erreichbar machen. Rekursion und <code>allow-query</code>/<code>allow-recursion</code> auf die vorgesehenen Netze begrenzen.</div>",
    "reviewed": "04.10.2026",
    "summary": "BIND9 im Lab aufsetzen und autoritative Zonen von rekursiver Auflösung sauber unterscheiden."
  },
  {
    "id": "powershell-basics",
    "category": "automation",
    "title": "PowerShell Grundlagen für Administratoren",
    "content": "<p>PowerShell ist die mächtige Skriptsprache von Microsoft zur Automatisierung von Verwaltungsaufgaben auf Windows-Systemen.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>Windows 10, 11 oder Windows Server</li>\n            <li>Grundkenntnisse der Windows-Bedienung</li>\n            <li>Administratorrechte für Systemaufgaben</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>PowerShell öffnen:</strong>\n                <p>Suche im Startmenü nach \"PowerShell\". Nutze für administrative Aufgaben den Rechtsklick -> <em>Als Administrator ausführen</em>.</p>\n            </li>\n            <li><strong>Verb-Nomen-Struktur verstehen:</strong>\n                <p>Cmdlets folgen immer dem Schema <code>Verb-Nomen</code>:</p>\n                <pre><code>Get-Command -Noun Service</code></pre>\n            </li>\n            <li><strong>Hilfesystem nutzen:</strong>\n                <p>Detaillierte Informationen und Beispiele abrufen:</p>\n                <pre><code>Get-Help Get-Process -Full\\nUpdate-Help</code></pre>\n            </li>\n            <li><strong>Pipelining (Filtern & Formatieren):</strong>\n                <p>Ausgaben eines Cmdlets an das nächste weiterleiten (<code>|</code>):</p>\n                <pre><code># Nur Prozesse mit 'chrome' im Namen anzeigen und als Tabelle formatieren:\\nGet-Process | Where-Object {\\$_.ProcessName -like \"chrome*\"} | Format-Table -AutoSize</code></pre>\n            </li>\n            <li><strong>Variablen verwenden:</strong>\n                <p>Werte mit <code>\\$</code> speichern und abrufen:</p>\n                <pre><code>\\$service = \"Spooler\"\\nGet-Service -Name \\$service</code></pre>\n            </li>\n            <li><strong>Erstes Skript erstellen (.ps1):</strong>\n                <p>Erstelle <code>MyFirstScript.ps1</code>:</p>\n                <pre><code>Write-Host \"Computername: \\$env:COMPUTERNAME\"\\nGet-Service | Where-Object {\\$_.Status -eq \"Running\"}</code></pre>\n                <p><strong>WICHTIG:</strong> Ausführungsrichtlinie einmalig anpassen:</p>\n                <pre><code>Set-ExecutionPolicy RemoteSigned\\n.\\\\MyFirstScript.ps1</code></pre>\n            </li>\n            <li><strong>Häufige Cmdlets für Fachinformatiker:</strong>\n                <ul>\n                    <li><code>Get-Service / Restart-Service</code> (Dienste)</li>\n                    <li><code>Get-Item / Remove-Item</code> (Dateisystem)</li>\n                    <li><code>Get-CimInstance</code> (Hardware & Systeminfo)</li>\n                    <li><code>Get-ADUser</code> (Active Directory - benötigt RSAT)</li>\n                </ul>\n            </li>\n        </ol>\n        <p>> STATUS: PowerShell-Sitzung bereit für Automatisierung.</p>",
    "reviewed": "04.10.2026",
    "summary": "PowerShell für Administration: Objekte, Pipeline, Dienste, Prozesse und sichere erste Automatisierung."
  },
  {
    "id": "samba-share-setup",
    "category": "server",
    "title": "Dateifreigaben mit Samba unter Linux",
    "content": "<p>Samba ermöglicht es Linux-Servern, als Dateiserver für Windows-, macOS- und Linux-Clients zu fungieren (SMB/CIFS-Protokoll).</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>Linux-Server (Debian, Ubuntu, CentOS)</li>\n            <li>Benutzer mit sudo-Rechten</li>\n            <li>Zielverzeichnisse für die Freigabe</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Samba installieren:</strong>\n                <pre><code>sudo apt update && sudo apt install samba samba-common-bin -y</code></pre>\n            </li>\n            <li><strong>Verzeichnisse & Rechte vorbereiten:</strong>\n                <p>Erstelle Ordner für öffentliche und private Zugriffe:</p>\n                <pre><code>sudo mkdir -p /srv/samba/public\\nsudo mkdir -p /srv/samba/private\\n\\n# Rechte setzen:\\nsudo chmod -R 0777 /srv/samba/public\\nsudo chmod -R 0770 /srv/samba/private\\nsudo chown -R root:sambashare /srv/samba/private</code></pre>\n            </li>\n            <li><strong>Konfiguration anpassen:</strong>\n                <p>Sichere die alte <code>smb.conf</code> und editiere die Datei:</p>\n                <pre><code>sudo cp /etc/samba/smb.conf /etc/samba/smb.conf.bak\\nsudo nano /etc/samba/smb.conf</code></pre>\n                <p>Füge am Ende der Datei die Freigabe-Definitionen hinzu:</p>\n                <pre><code>[public_share]\\n   path = /srv/samba/public\\n   browsable = yes\\n   guest ok = yes\\n   read only = no\\n\\n[private_share]\\n   path = /srv/samba/private\\n   valid users = @sambashare\\n   guest ok = no\\n   read only = no</code></pre>\n            </li>\n            <li><strong>Samba-Benutzer anlegen:</strong>\n                <p>Samba nutzt eigene Passwörter. Erstelle einen System-User und füge ihn Samba hinzu:</p>\n                <pre><code>sudo adduser benutzername_samba\\nsudo usermod -aG sambashare benutzername_samba\\nsudo smbpasswd -a benutzername_samba\\nsudo smbpasswd -e benutzername_samba</code></pre>\n            </li>\n            <li><strong>Dienst-Neustart & Firewall:</strong>\n                <pre><code>sudo systemctl restart smbd nmbd\\nsudo ufw allow 'Samba'</code></pre>\n            </li>\n            <li><strong>Verbindung testen:</strong>\n                <p><strong>Windows:</strong> Im Explorer <code>\\\\\\\\DEIN_SERVER_IP</code> eingeben.</p>\n                <p><strong>Linux/macOS:</strong> Im Dateimanager <code>smb://DEIN_SERVER_IP/public_share</code> nutzen.</p>\n            </li>\n        </ol>\n        <p>> STATUS: Samba-Server online. Dateiaustausch zwischen Systemen ist nun möglich.</p>",
    "reviewed": "04.10.2026",
    "summary": "Samba-Freigaben unter Linux mit Benutzern, Rechten und nachvollziehbarer Freigabekonfiguration einrichten."
  },
  {
    "id": "openvpn-setup",
    "category": "security",
    "title": "OpenVPN: sicherer Aufbau im Lab",
    "content": "<p>Ein VPN berührt Kryptografie, Routing, DNS und Firewall. Deshalb ist ein versionsabhängiges Copy-&-Paste-Rezept schnell veraltet. Für eine neue Installation die aktuelle OpenVPN-Dokumentation und die Pakete der verwendeten Distribution heranziehen.</p>\n<h4>Planung vor der Installation</h4>\n<ul><li>Eigenes VPN-Subnetz festlegen.</li><li>Definieren, welche internen Netze erreichbar sein sollen.</li><li>Entscheiden, ob nur internes Routing oder Full-Tunnel gewünscht ist.</li><li>PKI/Schlüssel getrennt und gesichert verwalten.</li><li>Firewall-Regeln und Rückroute dokumentieren.</li></ul>\n<h4>Read-only-Prüfungen bei Problemen</h4>\n<pre><code>systemctl status openvpn* --no-pager\nss -lunp\nip route\njournalctl -u openvpn-server@server --no-pager -n 100</code></pre>\n<p>Offizielle Dokumentation: <a href=\"https://openvpn.net/community-docs/\" target=\"_blank\" rel=\"noopener noreferrer\">OpenVPN Community Docs</a>.</p>",
    "reviewed": "04.10.2026",
    "summary": "OpenVPN strukturiert planen: PKI, Routing, Firewall und Client-Profile – ohne starre Copy-&-Paste-Konfiguration."
  },
  {
    "id": "arduino-blink-led",
    "category": "iot",
    "title": "Arduino: Eine LED blinken lassen",
    "content": "<p>Das \"Blink\"-Programm ist der Klassiker beim Einstieg in die Welt des Arduino. Es demonstriert die grundlegende Steuerung digitaler Ausgänge.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>Arduino-Board (z.B. Uno) & USB-Kabel</li>\n            <li>LED & Vorwiderstand (220-330 Ohm)</li>\n            <li>Steckbrett & Jumperkabel</li>\n            <li>Arduino IDE auf dem PC</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>IDE vorbereiten:</strong>\n                <p>Installiere die aktuelle Arduino IDE von <code>arduino.cc</code>.</p>\n            </li>\n            <li><strong>Schaltung aufbauen:</strong>\n                <p>Verbinde die Komponenten wie folgt:</p>\n                \n                <ul>\n                    <li>Langes Bein der LED (Anode) an <strong>Pin 13</strong>.</li>\n                    <li>Kurzes Bein (Kathode) über den <strong>Widerstand</strong> an <strong>GND</strong>.</li>\n                </ul>\n            </li>\n            <li><strong>Code (Sketch) laden:</strong>\n                <p>Kopiere diesen Code in die IDE:</p>\n                <pre><code>const int ledPin = 13;\\n\\nvoid setup() {\\n  pinMode(ledPin, OUTPUT);\\n}\\n\\nvoid loop() {\\n  digitalWrite(ledPin, HIGH);\\n  delay(1000);\\n  digitalWrite(ledPin, LOW);\\n  delay(1000);\\n}</code></pre>\n            </li>\n            <li><strong>Konfiguration:</strong>\n                <p>Wähle unter <em>Werkzeuge > Board</em> dein Modell (z.B. Arduino Uno) und unter <em>Port</em> den aktiven COM-Port aus.</p>\n            </li>\n            <li><strong>Upload:</strong>\n                <p>Klicke auf den Pfeil-Button. Sobald \"Hochladen abgeschlossen\" erscheint, beginnt die LED zu blinken.</p>\n            </li>\n        </ol>\n        <p>> STATUS: Systemtest erfolgreich. Hello World der Hardware abgeschlossen.</p>",
    "reviewed": "04.10.2026",
    "summary": "Arduino-Grundlagen mit einem einfachen LED-Beispiel und sauberer Pin-/Widerstandsplanung."
  },
  {
    "id": "esp-wlan-iot",
    "category": "iot",
    "title": "ESP32/ESP8266: WLAN & Datenübertragung",
    "content": "<p>Der ESP32 und ESP8266 sind ideal für IoT-Projekte. Diese Anleitung zeigt die WLAN-Verbindung und das Senden von Daten per HTTP GET.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>ESP32 oder ESP8266 Board</li>\n            <li>Arduino IDE mit installierten Board-Treibern</li>\n            <li>WLAN mit Internetzugang</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Board-Unterstützung:</strong>\n                <p>Füge in der IDE unter <em>Voreinstellungen</em> die Boardverwalter-URLs hinzu:</p>\n                <pre><code>ESP32: https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json\\nESP8266: https://arduino.esp8266.com/stable/package_esp8266com_index.json</code></pre>\n            </li>\n            <li><strong>Der Sketch (Mikrocontroller-Code):</strong>\n                <p>Passe SSID, Passwort und Server-IP im Code an:</p>\n                \n                <pre><code>#include &lt;WiFi.h&gt;\\n#include &lt;HTTPClient.h&gt;\\n\\nconst char* ssid = \"DEIN_WLAN\";\\nconst char* password = \"DEIN_PASSWORT\";\\n\\nvoid setup() {\\n  Serial.begin(115200);\\n  WiFi.begin(ssid, password);\\n  while (WiFi.status() != WL_CONNECTED) { delay(500); }\\n}\\n\\nvoid loop() {\\n  HTTPClient http;\\n  http.begin(\"http://SERVER_IP/data?value=42\");\\n  int httpCode = http.GET();\\n  http.end();\\n  delay(5000);\\n}</code></pre>\n            </li>\n            <li><strong>Test-Server (Python):</strong>\n                <p>Verwende dieses Skript auf deinem PC, um die Daten zu empfangen:</p>\n                <pre><code>from http.server import BaseHTTPRequestHandler, HTTPServer\\n\\nclass MyHandler(BaseHTTPRequestHandler):\\n    def do_GET(self):\\n        print(f\"Daten empfangen: {self.path}\")\\n        self.send_response(200)\\n        self.end_headers()\\n\\nHTTPServer(('', 80), MyHandler).serve_forever()</code></pre>\n            </li>\n            <li><strong>Überprüfung:</strong>\n                <p>Öffne den <em>Seriellen Monitor</em> (Baudrate 115200). Sobald \"WLAN verbunden\" erscheint, sendet der ESP alle 5 Sekunden Daten.</p>\n            </li>\n        </ol>\n        <p>> STATUS: IoT-Node aktiv. Verbindung zum Backend stabil.</p>",
    "reviewed": "04.10.2026",
    "summary": "ESP32/ESP8266 ins WLAN bringen und Datenübertragung als IoT-Grundlage verstehen."
  },
  {
    "id": "lemp-stack-ssl",
    "category": "server",
    "title": "LEMP-Stack & Let's Encrypt SSL einrichten",
    "content": "<p>Ein LEMP-Stack (Linux, Nginx, MariaDB, PHP-FPM) ist eine leistungsstarke Plattform für dynamische Webanwendungen. Diese Anleitung deckt die Installation und SSL-Absicherung ab.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>Debian 12/13 oder Ubuntu Server</li>\n            <li>Root-Zugriff oder Sudo-Rechte</li>\n            <li>Registrierte Domain mit A-Record auf Server-IP</li>\n            <li>Ports 80 & 443 in Firewall offen</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Nginx installieren:</strong>\n                <pre><code>sudo apt update && sudo apt install nginx -y\\nsudo systemctl enable --now nginx\\nsudo ufw allow 'Nginx Full'</code></pre>\n            </li>\n            <li><strong>MariaDB (Datenbank) installieren:</strong>\n                <pre><code>sudo apt install mariadb-server -y\\nsudo mysql_secure_installation</code></pre>\n                <p>Folge dem Assistenten, setze ein Root-Passwort und entferne anonyme Test-User.</p>\n            </li>\n            <li><strong>PHP-FPM installieren:</strong>\n                <p>Installiere PHP und wichtige Erweiterungen (Version ggf. anpassen):</p>\n                <pre><code>sudo apt install php-fpm php-mysql php-cli php-curl php-gd php-mbstring php-xml -y</code></pre>\n            </li>\n            <li><strong>Nginx Server Block konfigurieren:</strong>\n                <p>Erstelle <code>/etc/nginx/sites-available/deinedomain.conf</code>:</p>\n                \n                <pre><code>server {\\n    listen 80;\\n    server_name deinedomain.de www.deinedomain.de;\\n    root /var/www/deinedomain.de;\\n    index index.php index.html;\\n\\n    location / {\\n        try_files \\$uri \\$uri/ =404;\\n    }\\n\\n    location ~ \\\\.php\\$ {\\n        include snippets/fastcgi-php.conf;\\n        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;\\n    }\\n}</code></pre>\n                <p>Aktivieren:</p>\n                <pre><code>sudo ln -s /etc/nginx/sites-available/deinedomain.conf /etc/nginx/sites-enabled/\\nsudo nginx -t && sudo systemctl reload nginx</code></pre>\n            </li>\n            <li><strong>SSL mit Let's Encrypt (Certbot):</strong>\n                <pre><code>sudo apt install certbot python3-certbot-nginx -y\\nsudo certbot --nginx -d deinedomain.de -d www.deinedomain.de</code></pre>\n                <p>Wähle \"Redirect\", um allen Traffic automatisch auf HTTPS umzuleiten.</p>\n            </li>\n            <li><strong>Test & Abschluss:</strong>\n                <p>Erstelle eine Testdatei in <code>/var/www/deinedomain.de/info.php</code>:</p>\n                <pre><code>&lt;?php phpinfo(); ?&gt;</code></pre>\n                <p>Prüfe den Aufruf über <code>https://deinedomain.de/info.php</code>.</p>\n            </li>\n        </ol>\n        <p>> STATUS: LEMP-Stack einsatzbereit. Webserver ist per SSL verschlüsselt.</p>",
    "reviewed": "04.10.2026",
    "summary": "Nginx, PHP und Datenbank als Webstack betreiben und TLS mit Let’s Encrypt sauber ergänzen."
  },
  {
    "id": "monitoring-prometheus-grafana",
    "category": "monitoring",
    "title": "Server-Monitoring mit Prometheus & Grafana",
    "content": "<p>Prometheus sammelt Metriken über definierte Scrape-Targets; Grafana visualisiert sie. Der wichtigste Schritt ist nicht das Dashboard, sondern zu wissen, welche Metrik welche betriebliche Aussage trägt.</p>\n<h4>Prometheus-Konzept</h4>\n<pre><code>scrape_configs:\n  - job_name: node\n    static_configs:\n      - targets: ['127.0.0.1:9100']</code></pre>\n<p>Konfiguration nach Änderungen prüfen und Dienste über systemd überwachen. Paketnamen unterscheiden sich je nach Distribution.</p>\n<h4>Grafana</h4>\n<p>Grafana über das offizielle Repository bzw. die aktuelle Herstelleranleitung installieren: <a href=\"https://grafana.com/docs/grafana/latest/setup-grafana/installation/\" target=\"_blank\" rel=\"noopener noreferrer\">Grafana Installation</a>.</p>\n<h4>Betrieb</h4>\n<ul><li>Web-UIs nicht unnötig direkt ins Internet exponieren.</li><li>Standardpasswörter sofort ändern.</li><li>Dashboards nicht mit Alarmierung verwechseln.</li><li>Alert-Regeln mit Runbooks und Verantwortlichkeiten verbinden.</li></ul>",
    "reviewed": "04.10.2026",
    "summary": "Prometheus und Grafana als Monitoring-Stack verstehen: Exporter, Scrapes, Dashboards und sichere Erreichbarkeit."
  },
  {
    "id": "nginx-reverse-proxy",
    "category": "server",
    "title": "Reverse Proxy mit Nginx unter Debian",
    "content": "<p>Ein Reverse Proxy leitet externe Anfragen an interne Backend-Server weiter. Dies bietet Lastverteilung, SSL-Terminierung und erhöhte Sicherheit.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>Debian/Ubuntu Server mit Nginx</li>\n            <li>Backend-Dienst (z.B. auf 127.0.0.1:8080)</li>\n            <li>Domain mit A-Record</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Installation:</strong>\n                <pre><code>sudo apt update && sudo apt install nginx -y</code></pre>\n            </li>\n            <li><strong>Proxy-Konfiguration:</strong>\n                <p>Erstelle <code>/etc/nginx/sites-available/reverse_proxy.conf</code>:</p>\n                <pre><code>server {\\n    listen 80;\\n    server_name deinedomain.de;\\n\\n    location / {\\n        proxy_pass http://127.0.0.1:8080;\\n        proxy_set_header Host \\$host;\\n        proxy_set_header X-Real-IP \\$remote_addr;\\n        proxy_set_header X-Forwarded-For \\$proxy_add_x_forwarded_for;\\n        proxy_set_header X-Forwarded-Proto \\$scheme;\\n    }\\n}</code></pre>\n            </li>\n            <li><strong>Aktivieren:</strong>\n                <pre><code>sudo ln -s /etc/nginx/sites-available/reverse_proxy.conf /etc/nginx/sites-enabled/\\nsudo nginx -t && sudo systemctl reload nginx</code></pre>\n            </li>\n            <li><strong>Optional: SSL mit Certbot:</strong>\n                <pre><code>sudo apt install certbot python3-certbot-nginx -y\\nsudo certbot --nginx -d deinedomain.de</code></pre>\n            </li>\n        </ol>\n        <p>> STATUS: Proxy-Routing aktiv. Backend-Dienste sind nun sicher über Nginx erreichbar.</p>",
    "reviewed": "04.10.2026",
    "summary": "Nginx als Reverse Proxy mit geprüfter Konfiguration, Forwarded Headers und TLS einsetzen."
  },
  {
    "id": "windows-rds-setup",
    "category": "windows",
    "title": "Remotedesktopdienste (RDS) unter Windows Server",
    "content": "<p>RDS ermöglicht den remote Zugriff auf Desktops und Anwendungen auf einem zentralen Server. Ideal für Home-Office und Software-Konsolidierung.</p>\n        \n        <h4>Voraussetzungen:</h4>\n        <ul>\n            <li>Windows Server (AD-Mitglied)</li>\n            <li>Administratorrechte</li>\n            <li>RDS-Lizenzen (CALs)</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Rollen installieren:</strong>\n                <p>Wähle im Server-Manager folgende Rollendienste:</p>\n                <ul>\n                    <li><strong>RDSH:</strong> Hostet Anwendungen/Desktops</li>\n                    <li><strong>RDCB:</strong> Sitzungs-Broker</li>\n                    <li><strong>RDWA:</strong> Web-Zugriff</li>\n                </ul>\n            </li>\n            <li><strong>Sammlung erstellen:</strong>\n                <p>Gruppiere RDSH-Server und berechtigte Benutzergruppen im Bereich \"Remotedesktopdienste\".</p>\n            </li>\n            <li><strong>RemoteApp (Optional):</strong>\n                <p>Veröffentliche einzelne Programme (z.B. Office) statt des gesamten Desktops.</p>\n            </li>\n            <li><strong>Lizenzierung:</strong>\n                <p>Aktiviere den Lizenzserver und installiere die CALs (Pro Benutzer/Gerät).</p>\n            </li>\n            <li><strong>Client-Zugriff:</strong>\n                <p>Nutze <code>mstsc.exe</code> oder das Web-Portal <code>http://SERVER/RDWeb</code>.</p>\n            </li>\n        </ol>\n        <p>> STATUS: Terminalserver konfiguriert. Remote-Infrastruktur einsatzbereit.</p>",
    "reviewed": "04.10.2026",
    "summary": "RDS-Rollen, Collections, RemoteApp und Lizenzierung als Architekturüberblick einordnen."
  },
  {
    "id": "linux-hardware-info",
    "category": "server",
    "title": "Hardware-Informationen unter Linux abrufen",
    "content": "<p>Als Systemintegrator ist es essentiell, Hardware-Details präzise abzurufen. Linux bietet hierfür mächtige CLI-Tools.</p>\n        \n        <h4>Wichtige Abfrage-Befehle:</h4>\n        <ol>\n            <li><strong>CPU:</strong> \n                <pre><code>lscpu\\ncat /proc/cpuinfo</code></pre>\n            </li>\n            <li><strong>Arbeitsspeicher (RAM):</strong>\n                <pre><code>free -h\\nsudo dmidecode -t memory</code></pre>\n            </li>\n            <li><strong>Festplatten & Partitionen:</strong>\n                <pre><code>lsblk -f\\ndf -h\\nsudo smartctl -a /dev/sda</code></pre>\n            </li>\n            <li><strong>PCI & USB Geräte:</strong>\n                <pre><code>lspci -knn (Grafik, Netz, etc.)\\nlsusb -v</code></pre>\n            </li>\n            <li><strong>Netzwerkadapter:</strong>\n                <pre><code>ip a\\nsudo ethtool [interface]</code></pre>\n            </li>\n            <li><strong>Gesamtübersicht (Tools):</strong>\n                <p>Falls nicht vorhanden, installieren:</p>\n                <pre><code>sudo apt install inxi hwinfo -y\\ninxi -Fz\\nsudo hwinfo --short</code></pre>\n            </li>\n        </ol>\n        <p>> STATUS: Hardware-Inventarisierung abgeschlossen.</p>",
    "reviewed": "04.10.2026",
    "summary": "CPU, RAM, Storage, PCI/USB und Netzwerkhardware unter Linux mit Standardwerkzeugen inventarisieren."
  },
  {
    "id": "esp8266-wlan-repeater",
    "category": "iot",
    "title": "ESP8266: AP+STA-Modus verstehen (kein echter Repeater)",
    "content": "<p>Der ESP8266 kann gleichzeitig als Station (STA) mit einem WLAN verbunden sein und einen eigenen Access Point (AP) bereitstellen. Das allein macht ihn jedoch <strong>nicht</strong> zu einem transparenten WLAN-Repeater.</p>\n<h4>Einfacher AP+STA-Test</h4>\n<pre><code>#include &lt;ESP8266WiFi.h&gt;\n\nvoid setup() {\n  WiFi.mode(WIFI_AP_STA);\n  WiFi.begin(\"UplinkSSID\", \"UplinkPasswort\");\n  WiFi.softAP(\"ESP-Lab\", \"LabPasswort123\");\n}\n\nvoid loop() {}</code></pre>\n<p>Clients am SoftAP erhalten damit ein lokales WLAN zum ESP. Für echten Internet-/LAN-Durchsatz zwischen AP und Uplink sind zusätzlich Routing/NAT oder eine passende Repeater-Firmware nötig.</p>\n<div class=\"guide-warning\"><strong>Praxis:</strong> Für stabile WLAN-Erweiterung ist ein dafür vorgesehener Access Point oder Mesh-Knoten die bessere Lösung. Dieses Beispiel dient dem Verständnis des ESP-WLAN-Stacks.</div>",
    "reviewed": "04.10.2026",
    "summary": "ESP8266 gleichzeitig als WLAN-Client und Access Point betreiben und verstehen, warum das allein noch kein transparenter Repeater ist."
  },
  {
    "id": "esp8266-wlan-rover",
    "category": "iot",
    "title": "Mini-WLAN-Roboter mit ESP8266",
    "content": "<p>Ein per Webinterface steuerbarer Rover. Vermittelt Basics in Motorsteuerung und Mikrocontroller-Webservern.</p>\n        \n        <h4>Hardware & Verdrahtung:</h4>\n        <ul>\n            <li>ESP8266 + L298N Motortreiber</li>\n            <li>2x DC-Getriebemotoren + Chassis</li>\n            <li>Stromquelle (z.B. Powerbank)</li>\n        </ul>\n\n        <h4>Schritt-für-Schritt-Anleitung:</h4>\n        <ol>\n            <li><strong>Verkabelung (Beispiel):</strong>\n                <pre><code>L298N IN1 -> ESP D1 (GPIO5)\\nL298N IN2 -> ESP D2 (GPIO4)\\nL298N IN3 -> ESP D5 (GPIO14)\\nL298N IN4 -> ESP D6 (GPIO12)</code></pre>\n            </li>\n            <li><strong>Webserver-Logik:</strong>\n                <p>Der ESP hostet eine kleine HTML-Seite mit Buttons, die HTTP-Requests wie <code>/forward</code> senden.</p>\n            </li>\n            <li><strong>Programmierung:</strong>\n                <pre><code>#include &lt;ESP8266WebServer.h&gt;\\nESP8266WebServer server(80);\\n\\nvoid setup() {\\n  server.on(\"/forward\", handleForward);\\n  server.begin();\\n}\\n\\nvoid loop() { server.handleClient(); }</code></pre>\n            </li>\n            <li><strong>Steuerung:</strong>\n                <p>Rufe die IP des ESP im Browser auf. Nutze das Interface für Vorwärts, Rückwärts und Kurven.</p>\n            </li>\n        </ol>\n        <p>> STATUS: Rover einsatzbereit. Drahtlose Steuerung via Smartphone aktiv.</p>",
    "reviewed": "04.10.2026",
    "summary": "Kleinen ESP8266-Rover als Lernprojekt für GPIO, Motorsteuerung und lokalen Webserver aufbauen."
  },
  {
    "id": "nextcloud-update-redis",
    "category": "server",
    "title": "Nextcloud: Update & Performance-Tuning",
    "content": "<p>Bei Nextcloud-Updates zuerst die eigene Installationsart und die Versionssprünge prüfen. Container, Snap, AIO und klassische Paket-/Webroot-Installationen haben unterschiedliche Updatewege.</p>\n<h4>1. Vorher</h4>\n<ul><li>Datenbank und Datenverzeichnis sichern.</li><li>Backup-Restore testbar halten.</li><li>Release Notes und unterstützte PHP-/DB-Versionen prüfen.</li></ul>\n<h4>2. Status mit OCC prüfen</h4>\n<pre><code>sudo -u www-data php /var/www/nextcloud/occ status\nsudo -u www-data php /var/www/nextcloud/occ maintenance:mode --on</code></pre>\n<p>Den eigentlichen Updateweg passend zur Installation wählen und anschließend Datenbank-/App-Status prüfen.</p>\n<pre><code>sudo -u www-data php /var/www/nextcloud/occ upgrade\nsudo -u www-data php /var/www/nextcloud/occ maintenance:mode --off</code></pre>\n<h4>3. Redis</h4>\n<p>Redis kann für lokales Caching und File Locking eingesetzt werden. Ob TCP-Loopback, Unix-Socket, Authentisierung und Gruppenrechte genutzt werden, hängt vom Aufbau ab. Keine Passwörter aus Beispielkonfigurationen übernehmen.</p>\n<p>Offizielle Admin-Dokumentation: <a href=\"https://docs.nextcloud.com/server/latest/admin_manual/\" target=\"_blank\" rel=\"noopener noreferrer\">Nextcloud Admin Manual</a>.</p>",
    "reviewed": "04.10.2026",
    "summary": "Nextcloud kontrolliert aktualisieren: Backup, Wartungsmodus, OCC-Prüfungen und Redis nur passend zur Umgebung konfigurieren."
  },
  {
    "id": "windows-server-core-sconfig",
    "category": "windows",
    "title": "Windows Server Core: Konfiguration mit sconfig",
    "content": "<p>SConfig vereinfacht die Grundkonfiguration von Windows Server Core. Menüeinträge und Darstellung können sich zwischen Server-Versionen ändern, daher besser nach Funktion statt nach einer festen Nummer arbeiten.</p>\n<h4>Typische Aufgaben</h4>\n<ul><li>Computername und Domänen-/Arbeitsgruppenmitgliedschaft</li><li>Netzwerkadapter, statische IP und DNS</li><li>Windows Update</li><li>Remoteverwaltung</li><li>Datum, Uhrzeit und Telemetrie-/Update-Einstellungen je nach Version</li></ul>\n<h4>PowerShell ergänzend nutzen</h4>\n<pre><code>Get-NetIPConfiguration\nGet-WindowsFeature\nInstall-WindowsFeature -Name Web-Server</code></pre>\n<p>Bei produktiven Servern Rollen und Management-Zugriffe nach Minimalprinzip installieren und Änderungen dokumentieren.</p>",
    "reviewed": "04.10.2026",
    "summary": "Windows Server Core mit SConfig und PowerShell grundkonfigurieren, ohne sich auf versionsabhängige Menüpositionen zu verlassen."
  },
  {
    "id": "linux-ha-cluster",
    "category": "server",
    "title": "Pacemaker/Corosync: HA-Grundlagen & Fencing",
    "content": "<p>Pacemaker und Corosync können hochverfügbare Dienste orchestrieren. Ein belastbarer Cluster besteht aber nicht nur aus einer virtuellen IP: Quorum, Fencing, Ressourcenkonfiguration und Tests gehören zusammen.</p>\n<h4>Grundbegriffe</h4>\n<ul><li><strong>Corosync:</strong> Cluster-Kommunikation und Membership.</li><li><strong>Pacemaker:</strong> Ressourcen und Failover-Entscheidungen.</li><li><strong>Quorum:</strong> verhindert widersprüchliche Entscheidungen bei Netzpartitionen.</li><li><strong>STONITH/Fencing:</strong> stellt sicher, dass ein ausgefallener/isolierter Knoten nicht gleichzeitig weiter auf gemeinsame Ressourcen schreibt.</li></ul>\n<div class=\"guide-warning guide-danger\"><strong>Produktionsregel:</strong> <code>stonith-enabled=false</code> ist kein normales Produktions-Setup. Für echte HA muss Fencing geplant, konfiguriert und getestet werden.</div>\n<h4>Sichere Statusprüfungen</h4>\n<pre><code>crm status\ncorosync-quorumtool -s\nsystemctl status corosync pacemaker --no-pager</code></pre>\n<p>Ein Zwei-Knoten-Lab eignet sich zum Lernen, ist aber kein Beweis für ein produktionsreifes HA-Design. Storage, Netzwerkpfade und Fencing müssen zur realen Umgebung passen.</p>",
    "reviewed": "04.10.2026",
    "summary": "HA-Cluster richtig einordnen: Quorum, Ressourcen, Split-Brain und warum STONITH/Fencing kein lästiges Extra ist."
  },
  {
    "id": "proxmox-pve-setup",
    "category": "virtualization",
    "title": "Proxmox VE 9: Setup & Virtualisierung",
    "content": "<p>Proxmox VE kombiniert KVM für virtuelle Maschinen und LXC für Linux-Container. Stand Oktober 2026 ist die 9.x-Linie aktuell; die 9.2-Metapakete basieren auf Debian 13 (Trixie). Für Neuinstallationen ist die offizielle Proxmox-ISO der einfachste und am wenigsten fehleranfällige Weg.</p>\n<h4>1. Vor der Installation planen</h4>\n<ul><li>Management-IP, Hostname/FQDN und DNS</li><li>Storage-Aufteilung und gewünschtes Dateisystem</li><li>Bridge/VLAN-Konzept</li><li>Backup-Ziel getrennt vom PVE-Host</li></ul>\n<h4>2. Installation</h4>\n<p>Aktuelle ISO und Dokumentation direkt bei Proxmox beziehen: <a href=\"https://www.proxmox.com/en/downloads\" target=\"_blank\" rel=\"noopener noreferrer\">Downloads</a> · <a href=\"https://pve.proxmox.com/pve-docs/\" target=\"_blank\" rel=\"noopener noreferrer\">PVE-Dokumentation</a>.</p>\n<p>Nach der Installation ist die Weboberfläche standardmäßig über HTTPS auf Port 8006 erreichbar:</p>\n<pre><code>https://SERVER-IP:8006</code></pre>\n<h4>3. Erste Read-only-Prüfungen</h4>\n<pre><code>pveversion -v\nip -br address\nip route\npvesm status</code></pre>\n<h4>4. VM/LXC & Netzwerk</h4>\n<p><code>vmbr0</code> ist häufig die erste Linux-Bridge, aber nicht automatisch für jede Umgebung korrekt. VLAN-Awareness, Bonding, MTU und Firewall müssen zum physischen Netz passen.</p>\n<h4>5. Backup</h4>\n<p>Backups auf ein unabhängiges Ziel schreiben und Restore testen. Proxmox Backup Server ist dafür eine naheliegende Option; Snapshots allein ersetzen kein Backup.</p>\n<div class=\"guide-warning\"><strong>Repository-Hinweis:</strong> Alte Beispiele mit <code>bullseye</code> gehören zu PVE 7 und sind für PVE 9 falsch. Bei manueller Debian-Installation immer die zur aktuellen PVE-Version passende offizielle Repository-Anleitung verwenden.</div>",
    "reviewed": "04.10.2026",
    "summary": "Proxmox VE 9.x sauber planen: ISO-Installation, Management-Netz, Storage, Bridge und Backup – ohne alte Bullseye-Repositories."
  }
];
window.NOLDEN_TOOLS=[
  {
    "name": "Wireshark",
    "category": "Network",
    "desc": "Etablierter Netzwerkprotokoll-Analyzer für Paketmitschnitte und detaillierte Fehlersuche.",
    "url": "https://www.wireshark.org/download.html"
  },
  {
    "name": "Nmap",
    "category": "Network",
    "desc": "Portscanner und Host-Discovery-Werkzeug für Inventarisierung, Diagnose und autorisierte Security-Prüfungen.",
    "url": "https://nmap.org/download.html"
  },
  {
    "name": "PingPlotter",
    "category": "Network",
    "desc": "Visualisiert Latenz und Paketverlust entlang eines Netzwerkpfads.",
    "url": "https://www.pingplotter.com/download"
  },
  {
    "name": "AnyDesk",
    "category": "Remote",
    "desc": "Plattformübergreifende Remote-Desktop-Lösung für Support und Fernzugriff.",
    "url": "https://anydesk.com/de/downloads"
  },
  {
    "name": "mRemoteNG",
    "category": "Remote",
    "desc": "Multi-Protokoll-Verbindungsmanager für RDP, SSH, VNC und weitere Verbindungen.",
    "url": "https://mremoteng.org/download"
  },
  {
    "name": "PuTTY",
    "category": "Remote",
    "desc": "Kompakter SSH- und Terminal-Client für Windows.",
    "url": "https://www.putty.org/"
  },
  {
    "name": "WinSCP",
    "category": "System",
    "desc": "SFTP/SCP-Client für sicheren Dateitransfer zu Unix-/Linux-Systemen.",
    "url": "https://winscp.net/eng/download.php"
  },
  {
    "name": "Rufus",
    "category": "System",
    "desc": "Werkzeug zum Erstellen bootfähiger USB-Medien aus ISO-Abbildern.",
    "url": "https://rufus.ie/"
  },
  {
    "name": "Proxmox Backup Server",
    "category": "Backup",
    "desc": "Backup-Plattform für Proxmox-Umgebungen mit Deduplizierung, Verifikation und Restore-Funktionen.",
    "url": "https://www.proxmox.com/en/downloads"
  },
  {
    "name": "Bitwarden",
    "category": "Security",
    "desc": "Passwortmanager für die strukturierte Verwaltung von Zugangsdaten und Secrets.",
    "url": "https://bitwarden.com/download/"
  }
];
window.NOLDEN_CERTS=[
  {
    "url": "assets/cert/cisco-cyber-security.pdf",
    "title": "Cisco Cyber-Security",
    "desc": "Cisco Networking Academy"
  },
  {
    "url": "assets/cert/cisco-hardware-basics.pdf",
    "title": "Cisco Hardware Basics",
    "desc": "Cisco Networking Academy"
  },
  {
    "url": "assets/cert/cisco-ethical-hacker.pdf",
    "title": "Cisco Ethical Hacker",
    "desc": "Cisco Networking Academy"
  },
  {
    "url": "assets/cert/cisco-networking-basics.pdf",
    "title": "Cisco Network basics",
    "desc": "Cisco Networking Academy"
  },
  {
    "url": "assets/cert/ef-set-english.pdf",
    "title": "EF SET Zertifikat",
    "desc": "EF SET Sprachzertifikat"
  },
  {
    "url": "",
    "title": "ITIL® Foundation",
    "desc": "IT Service Management Zertifizierung · Nachweis auf Anfrage"
  },
  {
    "url": "assets/cert/sophos-endpoint-protection-sales.pdf",
    "title": "Winning with Endpoint Protection (SC09 v1.0)",
    "desc": "Sophos Partner Academy"
  },
  {
    "url": "assets/cert/sophos-workspace-protection-sales.pdf",
    "title": "Sophos Winning with Workspace Protection",
    "desc": "Sophos Partner Academy"
  },
  {
    "url": "assets/cert/sql-island.pdf",
    "title": "SQL Island",
    "desc": "Erfolgreicher Abschluss der SQL-Quest"
  },
  {
    "url": "assets/cert/sophos-endpoint-certified-engineer.pdf",
    "title": "Sophos Endpoint Certified Engineer v6.0 (ET15)",
    "desc": "Sophos Partner Academy"
  },
  {
    "url": "assets/cert/sophos-firewall-certified-engineer.pdf",
    "title": "Sophos Firewall Certified Engineer v22.0 (ET80)",
    "desc": "Sophos Partner Academy"
  },
  {
    "url": "assets/cert/sophos-mdr-sales.pdf",
    "title": "Winning with Sophos MDR (SC05 v1.0)",
    "desc": "Sophos Partner Academy"
  },
  {
    "url": "assets/cert/eu-ai-act.pdf",
    "title": "EU-AI-Act-Zertifikat",
    "desc": "EU AI Champions Initiative"
  },
  {
    "url": "assets/cert/cisco-packet-tracer-exploring.pdf",
    "title": "Exploring with Cisco Packet Tracer Zertifikat",
    "desc": "Cisco Networking Academy"
  },
  {
    "url": "assets/cert/cisco-packet-tracer-getting-started.pdf",
    "title": "Getting Started with Cisco Packet Tracer Zertifikat",
    "desc": "Cisco Networking Academy"
  },
  {
    "url": "assets/cert/cisco-network-devices-initial-config.pdf",
    "title": "Cisco Network Devices and Initial Configuration Zertifikat",
    "desc": "Cisco Networking Academy"
  }
];
window.NOLDEN_QUIZ=[
  {
    "question": "Welches OSI-Schicht-Protokoll ist für die logische Adressierung und das Routing von Paketen zuständig?",
    "options": [
      "Transportschicht",
      "Anwendungsschicht",
      "Netzwerkschicht",
      "Sicherungsschicht"
    ],
    "correctAnswer": "Netzwerkschicht",
    "feedback": "Die Netzwerkschicht (Layer 3) ist für IP-Adressierung und Routing zwischen verschiedenen Netzwerken verantwortlich. (Siehe LF09)",
    "difficulty": "medium"
  },
  {
    "question": "Welche der folgenden IP-Adressen ist eine private IPv4-Adresse?",
    "options": [
      "192.168.1.1",
      "200.100.50.25",
      "172.32.0.1",
      "8.8.8.8"
    ],
    "correctAnswer": "192.168.1.1",
    "feedback": "Private IPv4-Adressbereiche sind 10.0.0.0/8, 172.16.0.0/12 und 192.168.0.0/16. (Siehe LF03)",
    "difficulty": "easy"
  },
  {
    "question": "Welche Aufgabe hat ein DHCP-Server in einem Netzwerk?",
    "options": [
      "Namen in IP-Adressen auflösen",
      "Dateien speichern und freigeben",
      "Automatische Vergabe von IP-Adressen an Clients",
      "E-Mails versenden"
    ],
    "correctAnswer": "Automatische Vergabe von IP-Adressen an Clients",
    "feedback": "DHCP (Dynamic Host Configuration Protocol) vergibt dynamisch IP-Adressen und andere Netzwerkkonfigurationen an Geräte. (Siehe LF09)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Hauptzweck eines Firewalls?",
    "options": [
      "Viren scannen",
      "Unerwünschten Netzwerkverkehr blockieren",
      "Webseiten hosten",
      "Daten komprimieren"
    ],
    "correctAnswer": "Unerwünschten Netzwerkverkehr blockieren",
    "feedback": "Eine Firewall kontrolliert und filtert den Netzwerkverkehr basierend auf Sicherheitsregeln. (Siehe LF04, LF11b)",
    "difficulty": "easy"
  },
  {
    "question": "Wofür steht die Abkürzung 'OS' in 'Betriebssystem'?",
    "options": [
      "Online System",
      "Operating System",
      "Open Source",
      "Output Service"
    ],
    "correctAnswer": "Operating System",
    "feedback": "OS steht für Operating System (Betriebssystem). (Siehe LF02, LF-VT1, LF-VT2)",
    "difficulty": "easy"
  },
  {
    "question": "Welches Protokoll wird standardmäßig für den sicheren Austausch von Dateien über ein Netzwerk verwendet?",
    "options": [
      "FTP",
      "HTTP",
      "SFTP",
      "Telnet"
    ],
    "correctAnswer": "SFTP",
    "feedback": "SFTP (SSH File Transfer Protocol) bietet eine sichere Dateiübertragung über SSH, im Gegensatz zum unverschlüsselten FTP. (Siehe LF08)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Virtual Private Network' (VPN)?",
    "options": [
      "Ein privates lokales Netzwerk",
      "Ein Netzwerk nur für virtuelle Maschinen",
      "Eine sichere, verschlüsselte Verbindung über ein unsicheres Netzwerk",
      "Ein Netzwerk für Videokonferenzen"
    ],
    "correctAnswer": "Eine sichere, verschlüsselte Verbindung über ein unsicheres Netzwerk",
    "feedback": "Ein VPN erstellt einen sicheren Tunnel, um Daten vertraulich und integriert über öffentliche Netze zu übertragen. (Siehe LF09)",
    "difficulty": "medium"
  },
  {
    "question": "Welche Abkürzung beschreibt das Dateisystem 'New Technology File System'?",
    "options": [
      "FAT32",
      "NTFS",
      "EXT4",
      "HFS+"
    ],
    "correctAnswer": "NTFS",
    "feedback": "NTFS ist das primäre Dateisystem für Microsoft Windows NT und dessen Nachfolger. (Siehe LF02, LF-VT1)",
    "difficulty": "easy"
  },
  {
    "question": "Welche der folgenden Maßnahmen erhöht die Datensicherheit am effektivsten?",
    "options": [
      "Regelmäßige Systemneustarts",
      "Einsatz von Groß- und Kleinschreibung bei Dateinamen",
      "Regelmäßige Backups an einem separaten Ort",
      "Defragmentierung der Festplatte"
    ],
    "correctAnswer": "Regelmäßige Backups an einem separaten Ort",
    "feedback": "Regelmäßige Backups schützen vor Datenverlust durch Hardwaredefekte, Angriffe oder menschliches Versagen. (Siehe LF04)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein Hypervisor im Kontext der Virtualisierung?",
    "options": [
      "Ein Netzwerkprotokoll",
      "Ein Betriebssystem für Gamer",
      "Software zur Verwaltung virtueller Maschinen",
      "Ein Hardware-Chip zur Leistungssteigerung"
    ],
    "correctAnswer": "Software zur Verwaltung virtueller Maschinen",
    "feedback": "Ein Hypervisor (oder Virtual Machine Monitor, VMM) ist eine Software, Firmware oder Hardware, die virtuelle Maschinen erstellt und ausführt. (Siehe LF-VT2)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck eines 'Salt' in der Passwortsicherheit?",
    "options": [
      "Das Passwort salzen, um es haltbar zu machen",
      "Die Verschlüsselung zu verlangsamen",
      "Die Sicherheit von gehashten Passwörtern gegen Rainbow-Table-Angriffe zu erhöhen",
      "Ein Ersatz für Passwörter"
    ],
    "correctAnswer": "Die Sicherheit von gehashten Passwörtern gegen Rainbow-Table-Angriffe zu erhöhen",
    "feedback": "Ein Salt ist ein zufälliger Wert, der jedem Passwort vor dem Hashing hinzugefügt wird, um identische Passwörter unterschiedlich zu hashen und Rainbow-Table-Angriffe zu vereiteln. (Siehe dein Passwort-Manager Projekt!)",
    "difficulty": "hard"
  },
  {
    "question": "Welche der folgenden IPv6-Adressen ist eine Link-Local-Adresse?",
    "options": [
      "2001:db8::1",
      "fe80::1",
      "::1",
      "ff02::1"
    ],
    "correctAnswer": "fe80::1",
    "feedback": "Link-Local-Adressen in IPv6 beginnen immer mit 'fe80::/10' und sind nur im lokalen Netzwerksegment gültig. (Siehe Subnetting Rechner)",
    "difficulty": "hard"
  },
  {
    "question": "Was beschreibt der Begriff 'Phishing' in der IT-Sicherheit?",
    "options": [
      "Das Fangen von Fischen mit Computern",
      "Der Versuch, sensible Daten durch gefälschte Nachrichten zu erlangen",
      "Eine Methode zur Hardware-Optimierung",
      "Das automatische Löschen von Dateien"
    ],
    "correctAnswer": "Der Versuch, sensible Daten durch gefälschte Nachrichten zu erlangen",
    "feedback": "Phishing ist eine Betrugsmasche, bei der versucht wird, über gefälschte E-Mails oder Websites an persönliche Daten zu gelangen. (Siehe LF04)",
    "difficulty": "easy"
  },
  {
    "question": "Wofür wird das 'ping'-Kommando hauptsächlich verwendet?",
    "options": [
      "Eine Datei komprimieren",
      "Den Arbeitsspeicher leeren",
      "Die Erreichbarkeit eines Netzwerkgeräts testen",
      "Eine neue Anwendung installieren"
    ],
    "correctAnswer": "Die Erreichbarkeit eines Netzwerkgeräts testen",
    "feedback": "Ping sendet ICMP-Echo-Anfragen an ein Ziel und misst die Antwortzeit, um die Konnektivität zu prüfen. (Siehe LF03)",
    "difficulty": "easy"
  },
  {
    "question": "Welcher Dienst wird verwendet, um Domainnamen in IP-Adressen aufzulösen?",
    "options": [
      "DHCP",
      "FTP",
      "DNS",
      "SMTP"
    ],
    "correctAnswer": "DNS",
    "feedback": "Das Domain Name System (DNS) übersetzt menschenlesbare Domainnamen in maschinenlesbare IP-Adressen. (Siehe LF09)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein 'Ticket-System' im IT-Support?",
    "options": [
      "Ein System zum Buchen von Flugreisen",
      "Eine Datenbank für Support-Anfragen",
      "Ein System zur Verwaltung von Softwarelizenzen",
      "Ein Programm zur Erstellung von Präsentationen"
    ],
    "correctAnswer": "Eine Datenbank für Support-Anfragen",
    "feedback": "Ein Ticket-System (oder Incident-Management-System) wird verwendet, um Serviceanfragen und Störungen zu erfassen, zu verfolgen und zu bearbeiten. (Siehe LF06)",
    "difficulty": "medium"
  },
  {
    "question": "Welches Dateisystem wird typischerweise auf Linux-Systemen verwendet?",
    "options": [
      "NTFS",
      "FAT32",
      "EXT4",
      "HFS+"
    ],
    "correctAnswer": "EXT4",
    "feedback": "EXT4 (Fourth Extended Filesystem) ist das gängige Standard-Dateisystem in den meisten modernen Linux-Distributionen. (Siehe LF-VT2)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Hauptunterschied zwischen TCP und UDP?",
    "options": [
      "TCP ist schneller als UDP",
      "UDP ist verbindungsorientiert, TCP nicht",
      "TCP garantiert die Zustellung von Paketen, UDP nicht",
      "UDP verwendet Portnummern, TCP nicht"
    ],
    "correctAnswer": "TCP garantiert die Zustellung von Paketen, UDP nicht",
    "feedback": "TCP (Transmission Control Protocol) ist verbindungsorientiert und zuverlässig, während UDP (User Datagram Protocol) verbindungslos und unzuverlässig, aber schneller ist. (Siehe LF09)",
    "difficulty": "hard"
  },
  {
    "question": "Welcher Netzwerktyp ist auf große geografische Gebiete ausgelegt (z.B. ein Land oder die ganze Welt)?",
    "options": [
      "LAN",
      "WAN",
      "MAN",
      "PAN"
    ],
    "correctAnswer": "WAN",
    "feedback": "Ein Wide Area Network (WAN) deckt große geografische Distanzen ab und verbindet oft mehrere LANs. (Siehe LF09)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist die Funktion eines Routings im Computernetzwerk?",
    "options": [
      "Sicherung von Daten",
      "Zuweisung von IP-Adressen",
      "Auswahl des besten Pfades für Datenpakete",
      "Verwaltung von Benutzerkonten"
    ],
    "correctAnswer": "Auswahl des besten Pfades für Datenpakete",
    "feedback": "Routing ist der Prozess der Auswahl eines Pfades über ein oder mehrere Netzwerke, um Datenpakete von der Quelle zum Ziel zu transportieren. (Siehe LF09)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck von RAID 5?",
    "options": [
      "Daten auf zwei Festplatten spiegeln",
      "Daten auf mehrere Festplatten verteilen (Striping) ohne Redundanz",
      "Daten auf mehrere Festplatten verteilen mit Paritätsinformationen",
      "Eine einzige große Festplatte erstellen"
    ],
    "correctAnswer": "Daten auf mehrere Festplatten verteilen mit Paritätsinformationen",
    "feedback": "RAID 5 bietet Striping mit verteilter Parität, was eine gute Balance zwischen Leistung, Kapazität und Redundanz bietet. (Siehe LF11a)",
    "difficulty": "hard"
  },
  {
    "question": "Welches Konzept beschreibt die Bereitstellung von Computerressourcen (Server, Speicher, Datenbanken) über das Internet?",
    "options": [
      "Lokale Speicherung",
      "Client-Server-Architektur",
      "Cloud Computing",
      "Peer-to-Peer-Netzwerk"
    ],
    "correctAnswer": "Cloud Computing",
    "feedback": "Cloud Computing ermöglicht den bedarfsgesteuerten Zugriff auf geteilte IT-Ressourcen über das Internet als Dienstleistung. (Siehe LF11a, LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Malware-Angriff'?",
    "options": [
      "Ein physischer Angriff auf Hardware",
      "Ein Angriff durch bösartige Software",
      "Ein DDoS-Angriff",
      "Ein Angriff, der nur durch Menschen ausgeführt wird"
    ],
    "correctAnswer": "Ein Angriff durch bösartige Software",
    "feedback": "Malware ist ein Überbegriff für schädliche Software wie Viren, Würmer, Trojaner etc., die Systeme infizieren kann. (Siehe LF04)",
    "difficulty": "easy"
  },
  {
    "question": "Welche Art von Backup kopiert alle ausgewählten Daten, aber setzt das Archivbit nicht zurück?",
    "options": [
      "Voll-Backup",
      "Inkrementelles Backup",
      "Differentielles Backup",
      "Synthetisches Backup"
    ],
    "correctAnswer": "Differentielles Backup",
    "feedback": "Ein differentielles Backup sichert alle Änderungen seit dem letzten Voll-Backup. Ein inkrementelles Backup nur die Änderungen seit dem letzten Backup jeglicher Art. (Siehe LF04)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist ein 'Container' (z.B. Docker) in der Softwareentwicklung?",
    "options": [
      "Ein virtueller Server",
      "Ein Paketmanager",
      "Eine leichte, portable, ausführbare Software-Einheit, die Code und alle Abhängigkeiten enthält",
      "Eine Art von Datenbank"
    ],
    "correctAnswer": "Eine leichte, portable, ausführbare Software-Einheit, die Code und alle Abhängigkeiten enthält",
    "feedback": "Container bieten Isolation auf Betriebssystemebene und ermöglichen konsistente Umgebungen für die Bereitstellung von Anwendungen. (Siehe LF-VT2)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'SAN' (Storage Area Network)?",
    "options": [
      "Ermöglicht Client-Zugriff auf das Internet",
      "Verbindet Server direkt mit Speicherressourcen auf Blockebene",
      "Bietet E-Mail-Dienste",
      "Verwaltet Netzwerk-Switches"
    ],
    "correctAnswer": "Verbindet Server direkt mit Speicherressourcen auf Blockebene",
    "feedback": "Ein SAN ist ein dediziertes Hochgeschwindigkeitsnetzwerk, das Servern den direkten Zugriff auf gemeinsame Speicherressourcen auf Blockebene ermöglicht, als wären es lokale Festplatten. (Siehe LF11a)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Befehl, um in Linux alle laufenden Prozesse anzuzeigen?",
    "options": [
      "ls",
      "cd",
      "ps aux",
      "grep"
    ],
    "correctAnswer": "ps aux",
    "feedback": "Der 'ps aux'-Befehl zeigt eine Momentaufnahme der aktuell laufenden Prozesse im System an. (Siehe LF10b)",
    "difficulty": "easy"
  },
  {
    "question": "Welcher HTTP-Statuscode zeigt an, dass eine Webseite erfolgreich abgerufen wurde?",
    "options": [
      "404 Not Found",
      "500 Internal Server Error",
      "200 OK",
      "403 Forbidden"
    ],
    "correctAnswer": "200 OK",
    "feedback": "Der 200-Statuscode 'OK' zeigt an, dass die HTTP-Anfrage erfolgreich bearbeitet wurde. (Siehe LF09)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck eines 'Virtual Host' in einem Webserver wie Apache?",
    "options": [
      "Eine virtuelle Maschine zu betreiben",
      "Mehrere Domains oder Websites auf einem einzigen Server zu hosten",
      "Eine virtuelle Festplatte zu erstellen",
      "Einen Webserver physisch zu trennen"
    ],
    "correctAnswer": "Mehrere Domains oder Websites auf einem einzigen Server zu hosten",
    "feedback": "Virtual Hosts ermöglichen es einem Webserver, Anfragen für mehrere Domains oder Websites auf einer einzigen IP-Adresse zu bearbeiten. (Siehe LF10b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Unterschied zwischen einem Switch und einem Hub?",
    "options": [
      "Ein Hub ist schneller als ein Switch",
      "Ein Switch sendet Daten an alle Ports, ein Hub zielgerichtet",
      "Ein Hub ist ein intelligenteres Gerät als ein Switch",
      "Ein Switch sendet Daten zielgerichtet an den Empfängerport, ein Hub an alle Ports"
    ],
    "correctAnswer": "Ein Switch sendet Daten zielgerichtet an den Empfängerport, ein Hub an alle Ports",
    "feedback": "Ein Switch leitet Datenpakete gezielt an den vorgesehenen Empfänger weiter (Layer 2), während ein Hub Daten an alle angeschlossenen Geräte sendet (Layer 1). (Siehe LF03)",
    "difficulty": "hard"
  },
  {
    "question": "Was versteht man unter 'Integrität' im Kontext der IT-Sicherheit?",
    "options": [
      "Geheimhaltung von Daten",
      "Verfügbarkeit von Systemen",
      "Unverändertheit und Richtigkeit von Daten",
      "Schnelligkeit der Datenübertragung"
    ],
    "correctAnswer": "Unverändertheit und Richtigkeit von Daten",
    "feedback": "Integrität bedeutet, dass Daten vor unbefugter oder unbeabsichtigter Veränderung geschützt sind und ihre Richtigkeit gewährleistet ist. (Siehe LF04)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Vorteil von SSDs gegenüber HDDs für einen Server?",
    "options": [
      "Geringerer Preis pro GB",
      "Höhere Speicherkapazität",
      "Keine beweglichen Teile und schnellere Zugriffszeiten",
      "Höherer Stromverbrauch"
    ],
    "correctAnswer": "Keine beweglichen Teile und schnellere Zugriffszeiten",
    "feedback": "SSDs (Solid State Drives) sind aufgrund des fehlenden mechanischen Verschleißes wesentlich schneller, robuster und energieeffizienter als HDDs. (Siehe Komponentenübersicht)",
    "difficulty": "medium"
  },
  {
    "question": "Welche Art von Software ist dafür zuständig, die Hardware-Ressourcen eines Computers zu verwalten?",
    "options": [
      "Anwendungssoftware",
      "Treiber",
      "Compiler",
      "Betriebssystem"
    ],
    "correctAnswer": "Betriebssystem",
    "feedback": "Das Betriebssystem (OS) ist die zentrale Software, die alle Hardware- und Software-Ressourcen eines Computersystems verwaltet und die Ausführung von Anwendungen ermöglicht. (Siehe LF02)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck von DNS-Records vom Typ 'MX'?",
    "options": [
      "Auf die IP-Adresse eines Webservers verweisen",
      "Einen Alias für einen Hostnamen erstellen",
      "Die Mailserver für eine Domain angeben",
      "Den Start einer Zone definieren"
    ],
    "correctAnswer": "Die Mailserver für eine Domain angeben",
    "feedback": "MX-Records (Mail Exchanger) geben an, welche Mailserver für den Empfang von E-Mails für eine bestimmte Domain zuständig sind. (Siehe LF09)",
    "difficulty": "hard"
  },
  {
    "question": "Welches Protokoll wird für den E-Mail-Empfang verwendet, um E-Mails auf dem Server zu belassen?",
    "options": [
      "SMTP",
      "POP3",
      "IMAP",
      "HTTP"
    ],
    "correctAnswer": "IMAP",
    "feedback": "IMAP (Internet Message Access Protocol) ermöglicht es, E-Mails auf dem Server zu verwalten und von verschiedenen Geräten synchron darauf zuzugreifen. POP3 lädt E-Mails standardmäßig herunter und löscht sie vom Server. (Siehe LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Deduplizierung' im Kontext von Backups?",
    "options": [
      "Das Löschen doppelter Dateien",
      "Das Komprimieren von Backup-Daten",
      "Das Entfernen redundanter Datenblöcke, um Speicherplatz zu sparen",
      "Das Verschlüsseln von Backup-Daten"
    ],
    "correctAnswer": "Das Entfernen redundanter Datenblöcke, um Speicherplatz zu sparen",
    "feedback": "Deduplizierung identifiziert und speichert identische Datenblöcke nur einmal, auch wenn sie in mehreren Dateien oder Backups vorkommen, um den Speicherbedarf zu reduzieren. (Siehe Backup-Strategie)",
    "difficulty": "hard"
  },
  {
    "question": "Welche der folgenden Maßnahmen hilft, einen Brute-Force-Angriff auf SSH zu verhindern?",
    "options": [
      "Den SSH-Port ändern",
      "Ein komplexes Passwort verwenden",
      "Fail2Ban installieren",
      "Alle oben genannten"
    ],
    "correctAnswer": "Alle oben genannten",
    "feedback": "Alle genannten Maßnahmen erhöhen die Sicherheit: Den Port zu ändern reduziert die Scan-Angriffsfläche, ein komplexes Passwort macht das Erraten schwer, und Fail2Ban bannt Angreifer nach Fehlversuchen. (Siehe SSH-Härtung)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck eines 'Cronjob' in Linux?",
    "options": [
      "Dateien komprimieren",
      "Regelmäßig geplante Aufgaben ausführen",
      "Software installieren",
      "Den Kernel aktualisieren"
    ],
    "correctAnswer": "Regelmäßig geplante Aufgaben ausführen",
    "feedback": "Ein Cronjob ist eine Methode in Unix-ähnlichen Betriebssystemen, um Befehle oder Skripte automatisch zu festen Zeiten oder Intervallen auszuführen. (Siehe Nextcloud Cronjob)",
    "difficulty": "easy"
  },
  {
    "question": "Was bedeutet 'Idempotenz' im Kontext von Konfigurationsmanagement (z.B. Ansible)?",
    "options": [
      "Das System wird langsamer",
      "Die Ausführung eines Befehls hat immer das gleiche Ergebnis, unabhängig davon, wie oft er ausgeführt wird",
      "Der Befehl kann nur einmal ausgeführt werden",
      "Der Befehl ist nur für Root ausführbar"
    ],
    "correctAnswer": "Die Ausführung eines Befehls hat immer das gleiche Ergebnis, unabhängig davon, wie oft er ausgeführt wird",
    "feedback": "Idempotenz bedeutet, dass das Anwenden einer Konfiguration auf ein System immer denselben Endzustand herbeiführt, egal wie oft die Operation wiederholt wird, wenn das System bereits im gewünschten Zustand ist. (Siehe LF10b)",
    "difficulty": "hard"
  },
  {
    "question": "Welcher Begriff beschreibt den Prozess des Entdeckens von Schwachstellen in Systemen, bevor sie von Angreifern ausgenutzt werden?",
    "options": [
      "Penetration Testing",
      "Patch Management",
      "Incident Response",
      "Firewalling"
    ],
    "correctAnswer": "Penetration Testing",
    "feedback": "Penetration Testing (Pentesting) ist ein simulierter Angriff auf ein System, um dessen Schwachstellen proaktiv zu identifizieren. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'Load Balancers' in einer Server-Infrastruktur?",
    "options": [
      "Die Server herunterfahren",
      "Die Leistung der Festplatten erhöhen",
      "Den Netzwerkverkehr auf mehrere Server verteilen",
      "Die Anzahl der Benutzer limitieren"
    ],
    "correctAnswer": "Den Netzwerkverkehr auf mehrere Server verteilen",
    "feedback": "Ein Load Balancer verteilt eingehenden Netzwerkverkehr auf mehrere Backend-Server, um die Last gleichmäßig zu verteilen, die Verfügbarkeit zu erhöhen und die Performance zu verbessern. (Siehe LF12b)",
    "difficulty": "medium"
  },
  {
    "question": "Welche der folgenden Optionen ist KEINE Säule des Datenschutzes gemäß DSGVO?",
    "options": [
      "Rechtmäßigkeit",
      "Datenminimierung",
      "Unternehmensgewinn",
      "Zweckbindung"
    ],
    "correctAnswer": "Unternehmensgewinn",
    "feedback": "Die Grundsätze der DSGVO umfassen Rechtmäßigkeit, Fairness, Transparenz, Zweckbindung, Datenminimierung, Richtigkeit, Speicherbegrenzung, Integrität und Vertraulichkeit. Unternehmensgewinn gehört nicht dazu. (Siehe LF01)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Hauptzweck eines 'Message Queues' (z.B. RabbitMQ oder Kafka)?",
    "options": [
      "Dateien speichern",
      "Echtzeit-Videostreaming ermöglichen",
      "Asynchrone Kommunikation zwischen Anwendungen ermöglichen",
      "Datenbankabfragen optimieren"
    ],
    "correctAnswer": "Asynchrone Kommunikation zwischen Anwendungen ermöglichen",
    "feedback": "Message Queues ermöglichen es Anwendungen, Nachrichten asynchron auszutauschen, was die Kopplung reduziert, die Skalierbarkeit verbessert und die Fehlertoleranz erhöht. (Siehe LF08)",
    "difficulty": "hard"
  },
  {
    "question": "Welche Methode wird verwendet, um sicherzustellen, dass ein SSL/TLS-Zertifikat gültig ist und von einer vertrauenswürdigen Stelle ausgestellt wurde?",
    "options": [
      "MD5-Hashing",
      "Port-Scannen",
      "Zertifikatskettenprüfung",
      "Firewall-Regeln"
    ],
    "correctAnswer": "Zertifikatskettenprüfung",
    "feedback": "Die Zertifikatskettenprüfung (Certificate Chain Validation) überprüft die Vertrauenswürdigkeit eines Zertifikats, indem sie dessen Kette bis zu einer vertrauenswürdigen Root-Zertifizierungsstelle verfolgt. (Siehe SSL/TLS-Zertifikate)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist ein 'Identity and Access Management' (IAM) System?",
    "options": [
      "Ein System zur Verwaltung von Passwörtern",
      "Ein System zur Überwachung der Internetgeschwindigkeit",
      "Ein System zur Verwaltung und Steuerung von Benutzeridentitäten und deren Zugriffsrechten",
      "Ein System zur Automatisierung von IT-Prozessen"
    ],
    "correctAnswer": "Ein System zur Verwaltung und Steuerung von Benutzeridentitäten und deren Zugriffsrechten",
    "feedback": "IAM-Systeme verwalten den gesamten Lebenszyklus digitaler Identitäten und deren Berechtigungen, um sicherzustellen, dass die richtigen Personen Zugriff auf die richtigen Ressourcen haben. (Siehe LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Welcher Typ von Netzwerk-Angriff zielt darauf ab, einen Dienst unzugänglich zu machen, indem er ihn mit Anfragen überflutet?",
    "options": [
      "SQL Injection",
      "Cross-Site Scripting (XSS)",
      "Denial of Service (DoS)",
      "Man-in-the-Middle"
    ],
    "correctAnswer": "Denial of Service (DoS)",
    "feedback": "Ein DoS-Angriff (oder DDoS bei verteiltem Angriff) zielt darauf ab, die Verfügbarkeit eines Dienstes oder Servers zu stören, indem er überlastet wird. (Siehe LF04, LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der primäre Zweck von 'Versionskontrollsystemen' (z.B. Git)?",
    "options": [
      "Dateien verschlüsseln",
      "Software automatisch installieren",
      "Änderungen an Code und Dokumenten nachverfolgen und verwalten",
      "Netzwerk-Traffic überwachen"
    ],
    "correctAnswer": "Änderungen an Code und Dokumenten nachverfolgen und verwalten",
    "feedback": "Versionskontrollsysteme ermöglichen es, Änderungen an Dateien über die Zeit zu verfolgen, verschiedene Versionen zu verwalten, zusammenzuarbeiten und bei Bedarf zu früheren Zuständen zurückzukehren. (Siehe Projektmanagement)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Unterschied zwischen einem 'Process' und einem 'Thread' in einem Betriebssystem?",
    "options": [
      "Ein Prozess ist kleiner als ein Thread",
      "Ein Thread kann eigene Speicherbereiche haben, ein Prozess nicht",
      "Ein Prozess ist eine unabhängige Ausführungsumgebung, ein Thread ist eine Ausführungseinheit innerhalb eines Prozesses",
      "Ein Thread kann nur einen einzigen Prozess ausführen"
    ],
    "correctAnswer": "Ein Prozess ist eine unabhängige Ausführungsumgebung, ein Thread ist eine Ausführungseinheit innerhalb eines Prozesses",
    "feedback": "Ein Prozess ist eine eigenständige Instanz eines Programms mit eigenem Speicher, während ein Thread eine leichtere Ausführungseinheit ist, die den Speicher und andere Ressourcen des übergeordneten Prozesses teilt. (Siehe LF10b)",
    "difficulty": "hard"
  },
  {
    "question": "Welches Protokoll wird in der Regel für das Remote-Management von Netzwerkgeräten (z.B. Router, Switches) über die Kommandozeile verwendet?",
    "options": [
      "HTTP",
      "FTP",
      "SSH",
      "SNMP"
    ],
    "correctAnswer": "SSH",
    "feedback": "SSH (Secure Shell) ist das bevorzugte Protokoll für den sicheren Fernzugriff auf die Kommandozeile von Netzwerkgeräten und Servern. (Siehe SSH-Härtung)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck einer 'Hash-Funktion' in der Kryptographie?",
    "options": [
      "Daten verschlüsseln und entschlüsseln",
      "Einen geheimen Schlüssel generieren",
      "Einen eindeutigen digitalen Fingerabdruck einer Datenmenge erzeugen",
      "Zwei Dateien sicher zusammenführen"
    ],
    "correctAnswer": "Einen eindeutigen digitalen Fingerabdruck einer Datenmenge erzeugen",
    "feedback": "Eine Hash-Funktion wandelt beliebige Daten in einen festen String (Hash-Wert) um, der einzigartig ist und zur Überprüfung der Datenintegrität verwendet werden kann. (Siehe dein Prüfsummenrechner Projekt!)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist die 'Blacklist' in einer Firewall?",
    "options": [
      "Eine Liste vertrauenswürdiger IP-Adressen",
      "Eine Liste von IP-Adressen oder Diensten, denen der Zugriff explizit verweigert wird",
      "Eine Liste von blockierten Websites",
      "Eine Liste von erlaubten Anwendungen"
    ],
    "correctAnswer": "Eine Liste von IP-Adressen oder Diensten, denen der Zugriff explizit verweigert wird",
    "feedback": "Eine Blacklist (Sperrliste) ist eine Liste von Entitäten (IP-Adressen, Ports, Protokolle), denen der Zugriff explizit untersagt ist, während alles andere erlaubt ist. (Siehe UFW)",
    "difficulty": "easy"
  },
  {
    "question": "Welches Ziel hat die 'Zweckbindung' im Datenschutz (DSGVO)?",
    "options": [
      "Daten für jeden Zweck verwenden",
      "Daten nur für den ursprünglich festgelegten, expliziten und legitimen Zweck verarbeiten",
      "Daten an Dritte verkaufen",
      "Daten für immer speichern"
    ],
    "correctAnswer": "Daten nur für den ursprünglich festgelegten, expliziten und legitimen Zweck verarbeiten",
    "feedback": "Zweckbindung bedeutet, dass personenbezogene Daten nur für die zum Zeitpunkt der Erhebung klar definierten Zwecke verarbeitet werden dürfen. (Siehe LF01)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Single Point of Failure' (SPOF) in einem System?",
    "options": [
      "Eine Komponente, die das gesamte System schneller macht",
      "Eine Komponente, deren Ausfall zum Ausfall des gesamten Systems führt",
      "Ein einziges Netzwerkgerät",
      "Ein redundanter Server"
    ],
    "correctAnswer": "Eine Komponente, deren Ausfall zum Ausfall des gesamten Systems führt",
    "feedback": "Ein Single Point of Failure (SPOF) ist ein Teil eines Systems, dessen Ausfall das gesamte System unbrauchbar macht. (Siehe Serverumzug Projekt)",
    "difficulty": "medium"
  },
  {
    "question": "Welches Protokoll wird verwendet, um eine Zeitzone im Netzwerk zu synchronisieren?",
    "options": [
      "FTP",
      "SMTP",
      "NTP",
      "HTTP"
    ],
    "correctAnswer": "NTP",
    "feedback": "NTP (Network Time Protocol) wird zur Synchronisation der Uhren von Computersystemen über ein Netzwerk verwendet. (Siehe Lynis Report)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist 'Infrastructure as Code' (IaC)?",
    "options": [
      "Das Erstellen von Infrastruktur mit traditionellen manuellen Methoden",
      "Die Verwaltung und Bereitstellung von Infrastruktur über Code statt manueller Prozesse",
      "Das Programmieren von Hardware",
      "Das Schreiben von Kommentaren im Code"
    ],
    "correctAnswer": "Die Verwaltung und Bereitstellung von Infrastruktur über Code statt manueller Prozesse",
    "feedback": "IaC verwendet Code, um IT-Infrastruktur zu definieren, zu provisionieren und zu verwalten, wodurch Automatisierung und Reproduzierbarkeit verbessert werden. (Siehe LF10b)",
    "difficulty": "hard"
  },
  {
    "question": "Welche Aufgabe hat das 'BIOS' (Basic Input/Output System) in einem Computer?",
    "options": [
      "Das Betriebssystem starten",
      "Dateien speichern",
      "Webseiten anzeigen",
      "Anwendungen installieren"
    ],
    "correctAnswer": "Das Betriebssystem starten",
    "feedback": "Das BIOS ist eine Firmware, die den Computer beim Start initialisiert, die Hardware überprüft und das Laden des Betriebssystems einleitet. (Siehe Hardware-Check)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck eines 'Bare-Metal Hypervisors' (Typ 1)?",
    "options": [
      "Er läuft auf einem Host-Betriebssystem",
      "Er wird direkt auf der Hardware installiert und hat direkten Zugriff darauf",
      "Er emuliert Hardware vollständig in Software",
      "Er ist nur für das Testen von Betriebssystemen gedacht"
    ],
    "correctAnswer": "Er wird direkt auf der Hardware installiert und hat direkten Zugriff darauf",
    "feedback": "Ein Typ 1 Hypervisor (Bare-Metal) wird direkt auf der physischen Hardware installiert und kann VMs direkt verwalten, ohne ein Host-Betriebssystem zu benötigen. (Siehe KVM)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Open Source Software'?",
    "options": [
      "Software, die nur von bestimmten Herstellern genutzt werden darf",
      "Software, deren Quellcode frei einsehbar, nutzbar, veränderbar und verbreitbar ist",
      "Software, die nur offline genutzt werden kann",
      "Software, die sehr teuer ist"
    ],
    "correctAnswer": "Software, deren Quellcode frei einsehbar, nutzbar, veränderbar und verbreitbar ist",
    "feedback": "Open Source Software basiert auf dem Prinzip, dass der Quellcode öffentlich zugänglich ist und von jedermann eingesehen, modifiziert und verteilt werden kann. (Siehe Lizenzmodelle)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Hauptzweck von 'Log-Dateien' auf einem Server?",
    "options": [
      "Speichern von Benutzerdaten",
      "Speichern von Passwörtern",
      "Aufzeichnen von Systemereignissen und Aktivitäten zur Fehlerbehebung und Sicherheitsanalyse",
      "Temporäre Dateien speichern"
    ],
    "correctAnswer": "Aufzeichnen von Systemereignissen und Aktivitäten zur Fehlerbehebung und Sicherheitsanalyse",
    "feedback": "Log-Dateien protokollieren Systemereignisse, Fehlermeldungen, Zugriffe und andere Aktivitäten, die für die Überwachung, Fehlerbehebung und Sicherheitsanalyse entscheidend sind. (Siehe Lynis Report)",
    "difficulty": "medium"
  },
  {
    "question": "Welches der folgenden Protokolle wird für den sicheren Webverkehr verwendet?",
    "options": [
      "HTTP",
      "FTP",
      "HTTPS",
      "Telnet"
    ],
    "correctAnswer": "HTTPS",
    "feedback": "HTTPS (Hypertext Transfer Protocol Secure) ist die verschlüsselte Version von HTTP und wird für sichere Verbindungen im Web verwendet. (Siehe SSL-Zertifikate)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein 'VLAN' (Virtual Local Area Network)?",
    "options": [
      "Ein Netzwerk, das nur virtuelle Maschinen verbindet",
      "Ein virtuelles privates Netzwerk über das Internet",
      "Eine logische Segmentierung eines physischen Netzwerks",
      "Ein drahtloses lokales Netzwerk"
    ],
    "correctAnswer": "Eine logische Segmentierung eines physischen Netzwerks",
    "feedback": "Ein VLAN ermöglicht es, ein physisches Netzwerk in mehrere logische Segmente zu unterteilen, wodurch Geräte in verschiedenen VLANs voneinander isoliert werden können, auch wenn sie am selben Switch angeschlossen sind. (Siehe LF09)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'Proxy-Servers'?",
    "options": [
      "Dateien komprimieren",
      "Netzwerkgeräte mit Strom versorgen",
      "Als Vermittler zwischen Clients und anderen Servern fungieren, um Sicherheit und Leistung zu verbessern",
      "Datenbanken verwalten"
    ],
    "correctAnswer": "Als Vermittler zwischen Clients und anderen Servern fungieren, um Sicherheit und Leistung zu verbessern",
    "feedback": "Ein Proxy-Server agiert als Zwischenstation für Anfragen von Clients und kann Funktionen wie Caching, Filterung und Anonymisierung bieten. (Siehe Netzwerkkonzepte)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Load Balancing'?",
    "options": [
      "Das Ausbalancieren von Servern auf einem Tisch",
      "Das Verteilen von Anfragen auf mehrere Server, um Überlastung zu vermeiden",
      "Das Erhöhen der Prozessorleistung",
      "Das Löschen von überflüssigen Dateien"
    ],
    "correctAnswer": "Das Verteilen von Anfragen auf mehrere Server, um Überlastung zu vermeiden",
    "feedback": "Load Balancing ist die Verteilung von Arbeitslasten auf mehrere Rechenressourcen, um die Auslastung zu optimieren, den Durchsatz zu maximieren und die Antwortzeit zu minimieren. (Siehe LF12b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Active Directory' in Windows Server-Umgebungen?",
    "options": [
      "Eine Textverarbeitungssoftware",
      "Ein Dienst zur zentralen Verwaltung von Benutzern, Computern und Netzwerkressourcen",
      "Eine Datenbank für Finanzdaten",
      "Ein Backup-Programm"
    ],
    "correctAnswer": "Ein Dienst zur zentralen Verwaltung von Benutzern, Computern und Netzwerkressourcen",
    "feedback": "Active Directory (AD) ist ein Verzeichnisdienst von Microsoft, der zur Verwaltung von Benutzern, Gruppen, Computern und anderen Netzwerkressourcen in Domänennetzwerken verwendet wird. (Siehe LF09)",
    "difficulty": "hard"
  },
  {
    "question": "Welche der folgenden Maßnahmen ist ein Beispiel für 'Physikalische Sicherheit'?",
    "options": [
      "Ein starkes Passwort für den Server",
      "Regelmäßige Software-Updates",
      "Überwachungskameras im Serverraum",
      "Firewall-Konfiguration"
    ],
    "correctAnswer": "Überwachungskameras im Serverraum",
    "feedback": "Physikalische Sicherheit bezieht sich auf Maßnahmen, die den physischen Zugang zu Hardware und Daten beschränken und kontrollieren, um Diebstahl, Beschädigung oder unbefugten Zugriff zu verhindern. (Siehe LF04)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein 'Digitaler Fingerabdruck' in der IT-Sicherheit?",
    "options": [
      "Ein Scan des menschlichen Fingers",
      "Ein eindeutiger Hash-Wert einer Datei oder Nachricht",
      "Eine digitale Signatur für E-Mails",
      "Ein Identifikationsmerkmal für Benutzer"
    ],
    "correctAnswer": "Ein eindeutiger Hash-Wert einer Datei oder Nachricht",
    "feedback": "Ein digitaler Fingerabdruck ist ein Hash-Wert, der die Integrität einer Datei oder Nachricht überprüfen kann. (Siehe dein Prüfsummenrechner Projekt!)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck von 'Subnetting' in einem IPv4-Netzwerk?",
    "options": [
      "Die Anzahl der verfügbaren IP-Adressen erhöhen",
      "Ein Netzwerk in kleinere, besser verwaltbare Segmente unterteilen",
      "Die Internetgeschwindigkeit erhöhen",
      "Den Netzwerkverkehr verschlüsseln"
    ],
    "correctAnswer": "Ein Netzwerk in kleinere, besser verwaltbare Segmente unterteilen",
    "feedback": "Subnetting unterteilt ein großes Netzwerk in kleinere Subnetze, um die Netzwerkleistung zu verbessern, die IP-Adressen effizienter zu nutzen und die Sicherheit zu erhöhen. (Siehe Subnetting Rechner)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'SQL Injection'-Angriff?",
    "options": [
      "Eine Methode zur Datenbankoptimierung",
      "Das Einfügen von bösartigem SQL-Code in Eingabefelder, um die Datenbank zu manipulieren",
      "Das Sichern von SQL-Datenbanken",
      "Das Installieren einer SQL-Datenbank"
    ],
    "correctAnswer": "Das Einfügen von bösartigem SQL-Code in Eingabefelder, um die Datenbank zu manipulieren",
    "feedback": "SQL Injection ist eine Web-Sicherheitslücke, die es Angreifern ermöglicht, bösartigen SQL-Code in Datenbankabfragen einzuschleusen, um Daten zu stehlen oder zu manipulieren. (Siehe LF05)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'DHCP-Snooping' in der Netzwerksicherheit?",
    "options": [
      "Einen DHCP-Server heimlich überwachen",
      "Ein DHCP-Protokoll, das nur bestimmte Geräte zulässt",
      "Eine Sicherheitsfunktion, die unautorisierte DHCP-Server im Netzwerk verhindert und die Integrität von DHCP-Leases schützt",
      "Das Übertragen von Dateien über DHCP"
    ],
    "correctAnswer": "Eine Sicherheitsfunktion, die unautorisierte DHCP-Server im Netzwerk verhindert und die Integrität von DHCP-Leases schützt",
    "feedback": "DHCP Snooping ist eine Layer-2-Sicherheitsfunktion, die hilft, böswillige DHCP-Server zu verhindern und die Integrität der DHCP-Zuweisungen zu schützen. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Hauptvorteil von 'Container-Orchestrierung' (z.B. Kubernetes)?",
    "options": [
      "Manuelle Verwaltung von Containern",
      "Automatisierung der Bereitstellung, Skalierung und Verwaltung von Containern",
      "Verlangsamung von Container-Anwendungen",
      "Nur einen einzigen Container betreiben"
    ],
    "correctAnswer": "Automatisierung der Bereitstellung, Skalierung und Verwaltung von Containern",
    "feedback": "Container-Orchestrierung automatisiert das Management des Lebenszyklus von Containern, einschließlich Bereitstellung, Skalierung, Netzwerk und Fehlerbehebung, was die Betriebseffizienz massiv steigert. (Siehe LF10b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist eine 'DMZ' (Demilitarized Zone) in der Netzwerksicherheit?",
    "options": [
      "Ein Bereich im Netzwerk, der keinen Internetzugang hat",
      "Ein hochsicherer interner Bereich für kritische Daten",
      "Ein entmilitarisierter Bereich zwischen einem internen Netzwerk und einem externen Netzwerk (z.B. Internet) zum Hosten öffentlicher Dienste",
      "Ein Bereich, in dem alle Firewalls deaktiviert sind"
    ],
    "correctAnswer": "Ein entmilitarisierter Bereich zwischen einem internen Netzwerk und einem externen Netzwerk (z.B. Internet) zum Hosten öffentlicher Dienste",
    "feedback": "Eine DMZ ist ein Subnetz, das öffentlich zugängliche Server und Dienste hostet und als Pufferzone zwischen dem internen LAN und dem Internet dient, um die Sicherheit des internen Netzwerks zu erhöhen. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck von 'SSO' (Single Sign-On)?",
    "options": [
      "Mehrere Passwörter für jeden Dienst verwenden",
      "Sich bei jeder Anwendung einzeln anmelden",
      "Einmalige Anmeldung, um Zugang zu mehreren Anwendungen und Diensten zu erhalten",
      "Ein System zur Überwachung der Passwortstärke"
    ],
    "correctAnswer": "Einmalige Anmeldung, um Zugang zu mehreren Anwendungen und Diensten zu erhalten",
    "feedback": "SSO ermöglicht es Benutzern, sich einmal mit einem einzigen Satz von Anmeldeinformationen anzumelden und dann auf mehrere verbundene Systeme zuzugreifen, ohne sich erneut authentifizieren zu müssen. (Siehe IT-Sicherheit)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Reverse Proxy'?",
    "options": [
      "Ein Proxy, der den Client vor dem Server verbirgt",
      "Ein Proxy, der sich hinter dem Client befindet",
      "Ein Server, der Anfragen von Clients empfängt und sie an einen oder mehrere Backend-Server weiterleitet, um die Sicherheit, Leistung und Lastverteilung zu verbessern",
      "Ein Server, der nur ausgehende Verbindungen herstellt"
    ],
    "correctAnswer": "Ein Server, der Anfragen von Clients empfängt und sie an einen oder mehrere Backend-Server weiterleitet, um die Sicherheit, Leistung und Lastverteilung zu verbessern",
    "feedback": "Ein Reverse Proxy sitzt vor Webservern und leitet Client-Anfragen an diese weiter, wodurch er als Puffer dient, Sicherheit und Performance verbessert. (Siehe LF10b)",
    "difficulty": "hard"
  },
  {
    "question": "Welche der folgenden ist eine Aufgabe des 'Change Managements' nach ITIL?",
    "options": [
      "Benutzer-Passwörter zurücksetzen",
      "Die Planung und Kontrolle von Änderungen an IT-Services und Infrastruktur",
      "Neue Hardware installieren",
      "E-Mails an Benutzer versenden"
    ],
    "correctAnswer": "Die Planung und Kontrolle von Änderungen an IT-Services und Infrastruktur",
    "feedback": "Change Management ist der Prozess, der sicherstellt, dass Änderungen an der IT-Infrastruktur und den Services kontrolliert, effizient und mit minimalem Risiko durchgeführt werden. (Siehe ITIL Foundation)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Hauptvorteil von 'Automatisierung' in der IT-Administration?",
    "options": [
      "Verlangsamung von Prozessen",
      "Reduzierung der Sicherheit",
      "Reduzierung manueller Fehler, Beschleunigung von Aufgaben und Erhöhung der Konsistenz",
      "Erhöhung des Personalbedarfs"
    ],
    "correctAnswer": "Reduzierung manueller Fehler, Beschleunigung von Aufgaben und Erhöhung der Konsistenz",
    "feedback": "Automatisierung reduziert sich wiederholende manuelle Aufgaben, führt zu weniger Fehlern, schnelleren Durchlaufzeiten und einer höheren Zuverlässigkeit von Prozessen. (Siehe LF10b)",
    "difficulty": "easy"
  },
  {
    "question": "Welcher Begriff beschreibt die Fähigkeit eines Systems, höhere Lasten zu bewältigen, indem es Ressourcen hinzufügt?",
    "options": [
      "Härtung",
      "Skalierbarkeit",
      "Redundanz",
      "Optimierung"
    ],
    "correctAnswer": "Skalierbarkeit",
    "feedback": "Skalierbarkeit ist die Fähigkeit eines Systems, seine Leistung und Kapazität zu erhöhen oder zu verringern, um sich an schwankende Anforderungen anzupassen, indem Ressourcen hinzugefügt oder entfernt werden. (Siehe Serverumzug Projekt)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Continuous Integration' (CI) in der Softwareentwicklung?",
    "options": [
      "Das Testen von Software nur einmal pro Monat",
      "Das kontinuierliche Zusammenführen von Code-Änderungen in ein zentrales Repository, gefolgt von automatisierten Builds und Tests",
      "Das manuelle Kompilieren von Code",
      "Das nur einmalige Deployment von Software"
    ],
    "correctAnswer": "Das kontinuierliche Zusammenführen von Code-Änderungen in ein zentrales Repository, gefolgt von automatisierten Builds und Tests",
    "feedback": "CI ist eine Entwicklungspraxis, bei der Entwickler Code-Änderungen häufig in ein zentrales Repository integrieren, gefolgt von automatisierten Builds und Tests, um Fehler frühzeitig zu erkennen. (Siehe SDLC)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist ein 'SAN' (Storage Area Network)?",
    "options": [
      "Ermöglicht Client-Zugriff auf das Internet",
      "Verbindet Server direkt mit Speicherressourcen auf Blockebene",
      "Bietet E-Mail-Dienste",
      "Verwaltet Netzwerk-Switches"
    ],
    "correctAnswer": "Verbindet Server direkt mit Speicherressourcen auf Blockebene",
    "feedback": "Ein SAN ist ein Hochgeschwindigkeitsnetzwerk, das Servern den direkten Zugriff auf gemeinsame Speicherressourcen auf Blockebene ermöglicht, als wären es lokale Festplatten. (Siehe LF11a)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist ein 'Monitoring-Tool' auf einem Server?",
    "options": [
      "Ein Tool zur Dateikomprimierung",
      "Ein Tool zur Überwachung der Systemleistung und -zustand",
      "Ein Tool zur Textverarbeitung",
      "Ein Tool zur Passwortverwaltung"
    ],
    "correctAnswer": "Ein Tool zur Überwachung der Systemleistung und -zustand",
    "feedback": "Monitoring-Tools sammeln und analysieren Daten über die Leistung, Verfügbarkeit und den Zustand von Servern, Netzwerken und Anwendungen, um Probleme frühzeitig zu erkennen. (Siehe Lynis Report)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Hauptzweck eines 'Service Level Agreements' (SLA) im IT-Service-Management?",
    "options": [
      "Eine detaillierte technische Spezifikation",
      "Ein Vertrag, der die Qualität, Verfügbarkeit und Verantwortlichkeiten eines IT-Dienstes definiert",
      "Eine Liste aller installierten Software",
      "Ein Plan für Notfallwiederherstellung"
    ],
    "correctAnswer": "Ein Vertrag, der die Qualität, Verfügbarkeit und Verantwortlichkeiten eines IT-Dienstes definiert",
    "feedback": "Ein SLA ist eine Vereinbarung zwischen einem Dienstleister und einem Kunden, die die erwartete Servicequalität und die Verantwortlichkeiten beider Parteien festlegt. (Siehe ITIL Foundation)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Unterschied zwischen einem 'Virus' und einem 'Wurm'?",
    "options": [
      "Ein Virus infiziert nur Hardware, ein Wurm nur Software",
      "Ein Virus benötigt einen Host (z.B. eine ausführbare Datei), um sich zu verbreiten, ein Wurm kann sich selbst replizieren und verbreiten",
      "Ein Wurm infiziert nur Hardware, ein Virus nur Software",
      "Ein Virus kann sich nicht verbreiten, ein Wurm schon"
    ],
    "correctAnswer": "Ein Virus benötigt einen Host (z.B. eine ausführbare Datei), um sich zu verbreiten, ein Wurm kann sich selbst replizieren und verbreiten",
    "feedback": "Ein Virus ist schädlicher Code, der sich an andere Programme anheftet und deren Ausführung benötigt, um sich zu verbreiten. Ein Wurm ist eine eigenständige Malware, die sich ohne menschliches Zutun selbstständig verbreiten kann. (Siehe LF04)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Physische Sicherheit' in einem Rechenzentrum?",
    "options": [
      "Schutz vor Cyberangriffen",
      "Regelmäßige Software-Updates",
      "Zutrittskontrollen, Überwachungskameras und Brandschutzsysteme",
      "Verschlüsselung von Daten auf Festplatten"
    ],
    "correctAnswer": "Zutrittskontrollen, Überwachungskameras und Brandschutzsysteme",
    "feedback": "Physische Sicherheit bezieht sich auf den Schutz von Hardware und Daten vor unbefugtem physischem Zugriff, Diebstahl oder Beschädigung. (Siehe LF04)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck eines 'Asset Management Systems' in der IT?",
    "options": [
      "Die Verwaltung von Finanzanlagen",
      "Das Inventarisieren und Verwalten aller IT-Assets (Hardware, Software, Lizenzen) im Unternehmen",
      "Das Verwalten von Mitarbeitergehältern",
      "Das Erstellen von Marketingmaterialien"
    ],
    "correctAnswer": "Das Inventarisieren und Verwalten aller IT-Assets (Hardware, Software, Lizenzen) im Unternehmen",
    "feedback": "Asset Management ist der Prozess der Verfolgung und Verwaltung von IT-Assets im gesamten Lebenszyklus, von der Beschaffung bis zur Entsorgung. (Siehe ITIL Foundation)",
    "difficulty": "medium"
  },
  {
    "question": "Welches Protokoll wird oft für IoT-Geräte und das Versenden kleiner Nachrichtenpakete verwendet?",
    "options": [
      "HTTP",
      "FTP",
      "MQTT",
      "SMB"
    ],
    "correctAnswer": "MQTT",
    "feedback": "MQTT (Message Queuing Telemetry Transport) ist ein leichtgewichtiges Nachrichtenprotokoll, das für IoT-Geräte und Netzwerke mit geringer Bandbreite optimiert ist. (Siehe LF07)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Desaster Recovery'?",
    "options": [
      "Das Löschen aller Daten nach einem Unfall",
      "Der Prozess der Wiederherstellung der IT-Infrastruktur und -Dienste nach einem schwerwiegenden Vorfall",
      "Das Vermeiden von Katastrophen",
      "Das Planen von Evakuierungsrouten"
    ],
    "correctAnswer": "Der Prozess der Wiederherstellung der IT-Infrastruktur und -Dienste nach einem schwerwiegenden Vorfall",
    "feedback": "Desaster Recovery (DR) ist ein umfassender Plan zur Wiederherstellung von IT-Systemen und Daten nach einer Katastrophe, um den Geschäftsbetrieb schnellstmöglich wiederherzustellen. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Welches Kommando wird in Linux verwendet, um die CPU-Auslastung in Echtzeit zu überwachen?",
    "options": [
      "ls",
      "df",
      "top",
      "cat"
    ],
    "correctAnswer": "top",
    "feedback": "'top' zeigt eine dynamische Echtzeitansicht der laufenden Systemprozesse an, einschließlich CPU- und Speicherauslastung. (Siehe LF10b)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein 'Penetration Test'?",
    "options": [
      "Ein Leistungstest für Hardware",
      "Ein simulierter Cyberangriff auf ein System, um Schwachstellen zu finden",
      "Ein Test der physischen Infrastruktur",
      "Ein Software-Kompatibilitätstest"
    ],
    "correctAnswer": "Ein simulierter Cyberangriff auf ein System, um Schwachstellen zu finden",
    "feedback": "Ein Penetrationstest ist ein autorisierter simulierter Cyberangriff auf ein Computersystem, eine Anwendung oder ein Netzwerk, der darauf abzielt, ausnutzbare Schwachstellen zu finden. (Siehe LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Hauptzweck von 'Port-Scanning'?",
    "options": [
      "Einen Port in der Firewall schließen",
      "Verfügbare Dienste auf einem Host identifizieren",
      "Die Netzwerkgeschwindigkeit messen",
      "Einen Port umbenennen"
    ],
    "correctAnswer": "Verfügbare Dienste auf einem Host identifizieren",
    "feedback": "Port-Scanning ist der Prozess des Sendens von Anfragen an eine Reihe von Ports auf einem Host, um festzustellen, welche Dienste aktiv sind und lauschen. (Siehe LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist eine 'CVE' (Common Vulnerabilities and Exposures) Nummer?",
    "options": [
      "Eine fortlaufende Nummer für Software-Updates",
      "Ein Verzeichnis bekannter Sicherheitslücken",
      "Eine eindeutige Kennung für öffentlich bekannte Cybersicherheitslücken",
      "Ein Standard für sichere Passwörter"
    ],
    "correctAnswer": "Eine eindeutige Kennung für öffentlich bekannte Cybersicherheitslücken",
    "feedback": "Eine CVE-Nummer ist eine eindeutige ID, die einer bestimmten öffentlich bekannten Sicherheitslücke zugewiesen wird. (Siehe LF04)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'Repository' in der Softwareentwicklung (z.B. bei Git)?",
    "options": [
      "Ein Ort zum Speichern von Dokumenten",
      "Ein zentraler Speicherort für Code, der die Versionskontrolle ermöglicht",
      "Eine Art von Datenbank",
      "Ein beschreibbares Gerät für ISO-Dateien"
    ],
    "correctAnswer": "Ein zentraler Speicherort für Code, der die Versionskontrolle ermöglicht",
    "feedback": "Ein Repository ist ein zentraler Ort, an dem der Quellcode eines Projekts und seine gesamte Versionshistorie gespeichert und verwaltet wird. (Siehe GitHub)",
    "difficulty": "medium"
  },
  {
    "question": "Welcher Begriff beschreibt die Fähigkeit eines Systems, höhere Lasten zu bewältigen, indem es Ressourcen hinzufügt?",
    "options": [
      "Härtung",
      "Skalierbarkeit",
      "Redundanz",
      "Optimierung"
    ],
    "correctAnswer": "Skalierbarkeit",
    "feedback": "Skalierbarkeit ist die Fähigkeit eines Systems, seine Leistung und Kapazität zu erhöhen oder zu verringern, um sich an schwankende Anforderungen anzupassen, indem Ressourcen hinzugefügt oder entfernt werden. (Siehe Serverumzug Projekt)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Zwei-Faktor-Authentifizierung' (2FA)?",
    "options": [
      "Ein Passwort und ein Benutzername",
      "Die Anmeldung mit zwei verschiedenen Geräten",
      "Eine Authentifizierungsmethode, die zwei unterschiedliche Identitätsnachweise erfordert (z.B. Passwort und Code vom Handy)",
      "Zwei Passwörter für dasselbe Konto"
    ],
    "correctAnswer": "Eine Authentifizierungsmethode, die zwei unterschiedliche Identitätsnachweise erfordert (z.B. Passwort und Code vom Handy)",
    "feedback": "2FA erhöht die Sicherheit, indem neben dem Passwort ein zweiter Faktor (z.B. Smartphone-App, Fingerabdruck, Hardware-Token) zur Bestätigung der Identität erforderlich ist. (Siehe IT-Sicherheit)",
    "difficulty": "easy"
  },
  {
    "question": "Welches Protokoll wird verwendet, um Webseiten vom Server zum Browser zu übertragen?",
    "options": [
      "FTP",
      "SMTP",
      "HTTP",
      "DNS"
    ],
    "correctAnswer": "HTTP",
    "feedback": "HTTP (Hypertext Transfer Protocol) ist das Standardprotokoll für die Übertragung von Hypertext-Dokumenten im World Wide Web. (Siehe LF09)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist 'Single Point of Failure' (SPOF)?",
    "options": [
      "Eine redundante Komponente",
      "Ein einzelner Hardwarefehler",
      "Ein Teil eines Systems, dessen Ausfall zum Gesamtfehler des Systems führt",
      "Ein Backup-Server"
    ],
    "correctAnswer": "Ein Teil eines Systems, dessen Ausfall zum Gesamtfehler des Systems führt",
    "feedback": "Ein SPOF ist eine einzelne Komponente in einem System, deren Ausfall zum vollständigen Ausfall des gesamten Systems führt. Hohe Verfügbarkeit zielt darauf ab, SPOFs zu eliminieren. (Siehe Serverumzug Projekt)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Hauptzweck von 'Intrusion Detection Systems' (IDS)?",
    "options": [
      "Angriffe aktiv blockieren",
      "Bösartigen Code aus dem System entfernen",
      "Netzwerk- oder Systemaktivitäten auf Anzeichen von bösartigem Verhalten überwachen",
      "Neue Benutzerkonten erstellen"
    ],
    "correctAnswer": "Netzwerk- oder Systemaktivitäten auf Anzeichen von bösartigem Verhalten überwachen",
    "feedback": "Ein IDS überwacht den Netzwerkverkehr und/oder Systemprotokolle, um verdächtige Aktivitäten oder bekannte Angriffsmuster zu erkennen und zu melden. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Unterschied zwischen einem 'Rootkit' und einem 'Virus'?",
    "options": [
      "Ein Rootkit ist eine Hardware, ein Virus ist Software",
      "Ein Rootkit versteckt seine Anwesenheit auf einem System und ermöglicht unbefugten Zugriff, während ein Virus sich repliziert und verbreitet",
      "Ein Virus versteckt sich, ein Rootkit repliziert sich",
      "Rootkits sind legal, Viren nicht"
    ],
    "correctAnswer": "Ein Rootkit versteckt seine Anwesenheit auf einem System und ermöglicht unbefugten Zugriff, während ein Virus sich repliziert und verbreitet",
    "feedback": "Ein Rootkit ist eine Sammlung von Tools, die darauf abzielen, die Anwesenheit von Malware zu verbergen und den Zugriff auf ein System aufrechtzuerhalten. Ein Virus verbreitet sich durch Anheften an andere Programme. (Siehe LF04)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Data Governance'?",
    "options": [
      "Die Kontrolle von Datenmengen",
      "Ein Rahmenwerk von Richtlinien, Prozessen und Verantwortlichkeiten für die Verwaltung und den Schutz von Daten",
      "Ein Tool zum Löschen von Daten",
      "Das Speichern von Daten in der Cloud"
    ],
    "correctAnswer": "Ein Rahmenwerk von Richtlinien, Prozessen und Verantwortlichkeiten für die Verwaltung und den Schutz von Daten",
    "feedback": "Data Governance umfasst die Strategien, Standards und Prozesse zur Sicherstellung der Qualität, Sicherheit, Konformität und Verfügbarkeit von Daten. (Siehe LF08)",
    "difficulty": "hard"
  },
  {
    "question": "Welches System ist für die Verwaltung von Softwarepaketen auf Debian-basierten Linux-Systemen zuständig?",
    "options": [
      "RPM",
      "YUM",
      "APT",
      "Homebrew"
    ],
    "correctAnswer": "APT",
    "feedback": "APT (Advanced Package Tool) ist das Befehlszeilen-Tool zur Verwaltung von Softwarepaketen auf Debian, Ubuntu und anderen Debian-basierten Distributionen. (Siehe `apt install` Befehle)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck von 'Patch Managements'?",
    "options": [
      "Reparatur von Hardware",
      "Verwaltung und Anwendung von Software-Updates und Sicherheitspatches",
      "Das Erstellen von Dokumentationen",
      "Das Installieren neuer Betriebssysteme"
    ],
    "correctAnswer": "Verwaltung und Anwendung von Software-Updates und Sicherheitspatches",
    "feedback": "Patch Management ist der Prozess des Identifizierens, Testens und Anwendens von Updates (Patches) auf Software und Systeme, um Fehler zu beheben und Sicherheitslücken zu schließen. (Siehe LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Unterschied zwischen einem 'virtuellen' und einem 'physischen' Server?",
    "options": [
      "Ein virtueller Server hat mehr Hardware",
      "Ein physischer Server ist langsamer",
      "Ein virtueller Server ist eine Software-Implementierung, die auf physischer Hardware läuft und dessen Ressourcen teilt",
      "Ein physischer Server kann keine Betriebssysteme ausführen"
    ],
    "correctAnswer": "Ein virtueller Server ist eine Software-Implementierung, die auf physischer Hardware läuft und dessen Ressourcen teilt",
    "feedback": "Ein physischer Server ist eine dedizierte Hardware. Ein virtueller Server ist eine isolierte Umgebung, die auf dieser physischen Hardware durch einen Hypervisor erstellt wird. (Siehe KVM)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist 'Port Forwarding' in einem Router?",
    "options": [
      "Das Blockieren aller Ports",
      "Das Umleiten von eingehendem Netzwerkverkehr von einem externen Port zu einem internen Port und einer bestimmten IP-Adresse",
      "Das Erhöhen der Anzahl der Ports am Router",
      "Das automatische Zuweisen von IP-Adressen"
    ],
    "correctAnswer": "Das Umleiten von eingehendem Netzwerkverkehr von einem externen Port zu einem internen Port und einer bestimmten IP-Adresse",
    "feedback": "Port Forwarding (oder Portweiterleitung) leitet Anfragen von einem spezifischen Port deiner öffentlichen IP an einen Port und eine interne IP-Adresse in deinem lokalen Netzwerk weiter. (Siehe Fritz!Box Konfiguration)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Digitaler Zwilling' im Kontext von Industrie 4.0 oder IoT?",
    "options": [
      "Ein zweiter Computer im selben Netzwerk",
      "Eine exakte physische Kopie eines Geräts",
      "Eine virtuelle Repräsentation eines physischen Objekts oder Systems",
      "Ein Backup-System für digitale Daten"
    ],
    "correctAnswer": "Eine virtuelle Repräsentation eines physischen Objekts oder Systems",
    "feedback": "Ein Digitaler Zwilling ist eine virtuelle Kopie eines physischen Produkts, Prozesses oder Dienstes, die durch Daten aus der realen Welt aktualisiert wird und Simulationen ermöglicht. (Siehe LF07)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Client-Side Scripting'?",
    "options": [
      "Code, der auf dem Server ausgeführt wird",
      "Code, der im Webbrowser des Benutzers ausgeführt wird",
      "Code, der nur in Datenbanken funktioniert",
      "Ein Betriebssystem für Clients"
    ],
    "correctAnswer": "Code, der im Webbrowser des Benutzers ausgeführt wird",
    "feedback": "Client-Side Scripting (z.B. JavaScript, HTML, CSS) bezieht sich auf Code, der direkt im Webbrowser des Benutzers ausgeführt wird und für die Interaktivität und Darstellung der Webseite zuständig ist. (Siehe Subnetting Rechner)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck eines 'CMDB' (Configuration Management Database) nach ITIL?",
    "options": [
      "Eine Datenbank für Kundendaten",
      "Ein Speicher für Mediendateien",
      "Eine Datenbank, die Informationen über alle Konfigurationselemente (CIs) eines IT-Services enthält",
      "Ein System zur Verwaltung von E-Mails"
    ],
    "correctAnswer": "Eine Datenbank, die Informationen über alle Konfigurationselemente (CIs) eines IT-Services enthält",
    "feedback": "Eine CMDB ist eine zentrale Datenbank, die alle relevanten Informationen über die IT-Infrastruktur und Services speichert und deren Beziehungen abbildet. (Siehe ITIL Foundation)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Ransomware'?",
    "options": [
      "Eine Art von Antivirus-Software",
      "Ein Programm, das Ihren Computer schneller macht",
      "Malware, die Daten verschlüsselt und Lösegeld für deren Freigabe fordert",
      "Ein Dienst zum Versenden von E-Mails"
    ],
    "correctAnswer": "Malware, die Daten verschlüsselt und Lösegeld für deren Freigabe fordert",
    "feedback": "Ransomware ist eine Art von Malware, die den Zugriff auf Daten blockiert, indem sie diese verschlüsselt, und dann Lösegeld für die Entschlüsselung fordert. (Siehe LF04)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck von 'Log Rotation'?",
    "options": [
      "Logs manuell löschen",
      "Die Größe von Log-Dateien begrenzen, indem alte Logs archiviert oder gelöscht werden",
      "Logs an ein anderes System senden",
      "Logs verschlüsseln"
    ],
    "correctAnswer": "Die Größe von Log-Dateien begrenzen, indem alte Logs archiviert oder gelöscht werden",
    "feedback": "Log Rotation ist der Prozess des automatischen Archivierens, Komprimierens oder Löschens alter Log-Dateien, um Speicherplatz zu sparen und die Lesbarkeit zu verbessern. (Siehe Lynis Report)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Business Continuity Management' (BCM)?",
    "options": [
      "Das Erhöhen des Unternehmensgewinns",
      "Das Planen und Aufrechterhalten von Geschäftsabläufen nach einer Störung oder Katastrophe",
      "Das Managen von Mitarbeiterbeziehungen",
      "Das Erstellen von Werbekampagnen"
    ],
    "correctAnswer": "Das Planen und Aufrechterhalten von Geschäftsabläufen nach einer Störung oder Katastrophe",
    "feedback": "BCM ist ein Managementsystem, das sicherstellt, dass kritische Geschäftsfunktionen auch nach einer Katastrophe oder einem schwerwiegenden Vorfall aufrechterhalten oder schnell wiederhergestellt werden können. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck einer 'Testumgebung' in der Softwareentwicklung?",
    "options": [
      "Software direkt im Live-System testen",
      "Eine isolierte Umgebung, in der Software vor der Veröffentlichung getestet wird, um Fehler und Probleme zu finden",
      "Ein Ort, um fertige Software zu speichern",
      "Eine Umgebung nur für das Schreiben von Code"
    ],
    "correctAnswer": "Eine isolierte Umgebung, in der Software vor der Veröffentlichung getestet wird, um Fehler und Probleme zu finden",
    "feedback": "Eine Testumgebung ist eine separate Umgebung, die der Produktionsumgebung ähnelt und zur Validierung von Software vor dem Rollout verwendet wird, um Risiken zu minimieren. (Siehe Homelab Projekt)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein 'Vulnerability Scanner'?",
    "options": [
      "Ein Gerät, das Viren findet",
      "Ein Tool, das Systeme auf bekannte Sicherheitslücken und Fehlkonfigurationen prüft",
      "Ein Gerät zur Netzwerküberwachung",
      "Ein Tool zum Löschen von Dateien"
    ],
    "correctAnswer": "Ein Tool, das Systeme auf bekannte Sicherheitslücken und Fehlkonfigurationen prüft",
    "feedback": "Ein Vulnerability Scanner (Schwachstellen-Scanner) automatisiert die Suche nach bekannten Sicherheitslücken in Systemen und Anwendungen, um diese beheben zu können. (Siehe LF04)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Unterschied zwischen einem 'Webserver' und einem 'Webbrowser'?",
    "options": [
      "Ein Webserver zeigt Webseiten an, ein Webbrowser speichert sie",
      "Ein Webserver speichert Webseiten, ein Webbrowser fordert sie an und zeigt sie an",
      "Ein Webbrowser ist eine Hardware, ein Webserver ist Software",
      "Es gibt keinen Unterschied"
    ],
    "correctAnswer": "Ein Webserver speichert Webseiten, ein Webbrowser fordert sie an und zeigt sie an",
    "feedback": "Ein Webserver stellt Webseiten und Inhalte bereit. Ein Webbrowser ist eine Client-Software, die diese Inhalte anfordert, empfängt und darstellt. (Siehe Apache)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck einer 'PKI' (Public Key Infrastructure)?",
    "options": [
      "Private Schlüssel sicher speichern",
      "Ein Rahmenwerk zur Verwaltung digitaler Zertifikate und öffentlicher Schlüssel für sichere Kommunikation",
      "Passwörter verschlüsseln",
      "Netzwerkgeräte identifizieren"
    ],
    "correctAnswer": "Ein Rahmenwerk zur Verwaltung digitaler Zertifikate und öffentlicher Schlüssel für sichere Kommunikation",
    "feedback": "Eine PKI ist ein System zur Erstellung, Verwaltung, Verteilung, Nutzung, Speicherung und Widerrufung digitaler Zertifikate, die die Authentizität und Vertraulichkeit digitaler Kommunikation gewährleisten. (Siehe Kryptographie)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Port-Security' auf einem Switch?",
    "options": [
      "Den Switch mit einem Passwort schützen",
      "Sicherstellen, dass nur autorisierte Geräte über bestimmte Switch-Ports kommunizieren können",
      "Alle Ports im Switch blockieren",
      "Die Geschwindigkeit der Ports erhöhen"
    ],
    "correctAnswer": "Sicherstellen, dass nur autorisierte Geräte über bestimmte Switch-Ports kommunizieren können",
    "feedback": "Port-Security ist eine Funktion, die die Anzahl der MAC-Adressen, die an einem Switch-Port gelernt werden können, begrenzt, um unautorisierte Geräte und MAC-Flooding-Angriffe zu verhindern. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Welcher Netzwerkbefehl wird in Linux verwendet, um die Routing-Tabelle anzuzeigen?",
    "options": [
      "ip a",
      "ifconfig",
      "ip route",
      "ping"
    ],
    "correctAnswer": "ip route",
    "feedback": "'ip route' (oder das ältere 'netstat -r') zeigt die Routing-Tabelle des Systems an, die bestimmt, wie Datenpakete weitergeleitet werden. (Siehe LF09)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Unterschied zwischen 'Authentifizierung' und 'Autorisierung'?",
    "options": [
      "Authentifizierung prüft, wer Sie sind; Autorisierung prüft, was Sie tun dürfen",
      "Authentifizierung ist für Hardware, Autorisierung für Software",
      "Authentifizierung ist optional, Autorisierung nicht",
      "Es gibt keinen Unterschied"
    ],
    "correctAnswer": "Authentifizierung prüft, wer Sie sind; Autorisierung prüft, was Sie tun dürfen",
    "feedback": "Authentifizierung ist der Prozess, bei dem die Identität eines Benutzers überprüft wird. Autorisierung ist der Prozess, bei dem entschieden wird, welche Zugriffsrechte der authentifizierte Benutzer auf Ressourcen hat. (Siehe IT-Sicherheit)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'WAF' (Web Application Firewall)?",
    "options": [
      "Eine Firewall für das gesamte Netzwerk",
      "Eine Firewall, die speziell zum Schutz von Webanwendungen vor Angriffen auf Anwendungsebene entwickelt wurde",
      "Ein Tool zum Scannen von Viren",
      "Ein System zur Überwachung der Serverleistung"
    ],
    "correctAnswer": "Eine Firewall, die speziell zum Schutz von Webanwendungen vor Angriffen auf Anwendungsebene entwickelt wurde",
    "feedback": "Eine WAF schützt Webanwendungen vor spezifischen Angriffen wie SQL Injection, Cross-Site Scripting (XSS) und anderen OWASP Top 10 Schwachstellen. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck von 'SNI' (Server Name Indication) bei TLS/SSL?",
    "options": [
      "Einen Servernamen in eine IP-Adresse auflösen",
      "Einen Servernamen in einem SSL-Zertifikat angeben, wenn mehrere Websites auf derselben IP-Adresse gehostet werden",
      "Die Verschlüsselungsstärke erhöhen",
      "Client-IP-Adressen verbergen"
    ],
    "correctAnswer": "Einen Servernamen in einem SSL-Zertifikat angeben, wenn mehrere Websites auf derselben IP-Adresse gehostet werden",
    "feedback": "SNI ermöglicht es einem Server, mehrere SSL/TLS-Zertifikate auf einer einzigen IP-Adresse und einem einzigen Port (443) zu hosten, indem der Client den angeforderten Hostnamen während des TLS-Handshakes angibt. (Siehe SSL/TLS)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'White-Box Testing' in der Softwareentwicklung?",
    "options": [
      "Das Testen ohne Kenntnis des internen Codes",
      "Das Testen mit vollständiger Kenntnis des internen Codes und der Systemarchitektur",
      "Das Testen der Benutzeroberfläche",
      "Das Testen nur der Datenbank"
    ],
    "correctAnswer": "Das Testen mit vollständiger Kenntnis des internen Codes und der Systemarchitektur",
    "feedback": "White-Box Testing (oder strukturelles Testen) ist eine Testmethode, bei der Tester die interne Struktur und den Code des Systems kennen und verwenden, um Testfälle zu entwerfen. (Siehe Softwareentwicklung)",
    "difficulty": "hard"
  },
  {
    "question": "Welcher Linux-Befehl wird verwendet, um die offenen Ports eines Systems anzuzeigen?",
    "options": [
      "ifconfig",
      "ping",
      "netstat -tulpen",
      "grep"
    ],
    "correctAnswer": "netstat -tulpen",
    "feedback": "'netstat -tulpen' (oder 'ss -tulpen') zeigt alle offenen (listening) TCP- und UDP-Ports sowie die zugehörigen Prozesse an. (Siehe Lynis Report)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Bug Bounty-Programm'?",
    "options": [
      "Ein Bonus für Mitarbeiter",
      "Ein Programm, das ethische Hacker belohnt, die Sicherheitslücken in Software oder Systemen finden und melden",
      "Ein Programm zum Finden von Insekten im Serverraum",
      "Ein Programm zur Software-Installation"
    ],
    "correctAnswer": "Ein Programm, das ethische Hacker belohnt, die Sicherheitslücken in Software oder Systemen finden und melden",
    "feedback": "Bug Bounty-Programme bieten finanzielle Belohnungen für das verantwortungsvolle Aufdecken von Softwarefehlern und Sicherheitslücken, um die Sicherheit zu verbessern. (Siehe IT-Sicherheit)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Unterschied zwischen einem 'Webserver' und einem 'Application Server'?",
    "options": [
      "Ein Webserver ist nur für Linux",
      "Ein Webserver liefert statische Inhalte (HTML, CSS), ein Application Server verarbeitet dynamische Inhalte und Geschäftslogik",
      "Ein Application Server ist nur für Datenbanken",
      "Es gibt keinen Unterschied"
    ],
    "correctAnswer": "Ein Webserver liefert statische Inhalte (HTML, CSS), ein Application Server verarbeitet dynamische Inhalte und Geschäftslogik",
    "feedback": "Ein Webserver (z.B. Apache, Nginx) liefert statische oder serverseitig generierte Webseiten. Ein Application Server (z.B. WildFly, Tomcat) stellt die Laufzeitumgebung für dynamische Anwendungen und Geschäftslogik bereit. (Siehe LF10b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'Digitalen Zertifikats' (X.509)?",
    "options": [
      "Das Erstellen von Dokumenten",
      "Die Überprüfung der Identität einer Person oder Entität im Internet",
      "Das Speichern von Passwörtern",
      "Das Beschleunigen von Downloads"
    ],
    "correctAnswer": "Die Überprüfung der Identität einer Person oder Entität im Internet",
    "feedback": "Ein digitales Zertifikat ist ein elektronisches Dokument, das die Identität eines Benutzers, Servers oder einer Organisation in der Online-Kommunikation bestätigt. (Siehe SSL/TLS)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Hauptzweck einer 'Umask' in Linux?",
    "options": [
      "Die maximale Dateigröße festlegen",
      "Standard-Dateiberechtigungen für neu erstellte Dateien und Verzeichnisse festlegen",
      "Die Anzahl der Benutzer begrenzen",
      "Die Systemzeit synchronisieren"
    ],
    "correctAnswer": "Standard-Dateiberechtigungen für neu erstellte Dateien und Verzeichnisse festlegen",
    "feedback": "Die umask (User Mask) ist ein Wert, der die Standardberechtigungen für neu erstellte Dateien und Verzeichnisse bestimmt, indem sie 'maskiert' (entfernt) werden. (Siehe Lynis Report)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'DevOps'?",
    "options": [
      "Eine Programmiersprache",
      "Eine Methode zur Trennung von Entwicklung und Betrieb",
      "Eine Reihe von Praktiken, die die Zusammenarbeit zwischen Softwareentwicklung (Dev) und IT-Betrieb (Ops) automatisieren und verbessern",
      "Ein spezielles Betriebssystem"
    ],
    "correctAnswer": "Eine Reihe von Praktiken, die die Zusammenarbeit zwischen Softwareentwicklung (Dev) und IT-Betrieb (Ops) automatisieren und verbessern",
    "feedback": "DevOps ist eine Kultur, Bewegung oder Praxis, die darauf abzielt, die Prozesse der Softwareentwicklung und des Betriebs zu vereinheitlichen. (Siehe Softwareentwicklung)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist ein 'Mainframe'?",
    "options": [
      "Ein kleiner, tragbarer Computer",
      "Ein großer, leistungsstarker Computer, der hauptsächlich von großen Organisationen für kritische Anwendungen und Massendatenverarbeitung verwendet wird",
      "Ein spezialisierter Server für Webhosting",
      "Ein Computer, der nur Spiele ausführt"
    ],
    "correctAnswer": "Ein großer, leistungsstarker Computer, der hauptsächlich von großen Organisationen für kritische Anwendungen und Massendatenverarbeitung verwendet wird",
    "feedback": "Ein Mainframe ist ein Hochleistungssystem, das für die Verarbeitung großer Datenmengen und komplexer Transaktionen in Unternehmen entwickelt wurde. (Siehe Hardware)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'Redundanzkonzepts'?",
    "options": [
      "Das System langsamer machen",
      "Fehler durch doppelte Komponenten oder Daten zu tolerieren und die Verfügbarkeit zu erhöhen",
      "Komponenten entfernen, um Platz zu sparen",
      "Nur eine einzige Komponente verwenden"
    ],
    "correctAnswer": "Fehler durch doppelte Komponenten oder Daten zu tolerieren und die Verfügbarkeit zu erhöhen",
    "feedback": "Redundanz beinhaltet das Duplizieren kritischer Systemkomponenten oder Daten, um die Verfügbarkeit zu gewährleisten, falls eine Komponente ausfällt. (Siehe RAID)",
    "difficulty": "medium"
  },
  {
    "question": "Welches Protokoll wird verwendet, um Zeitpakete im Internet zu senden?",
    "options": [
      "HTTP",
      "NTP",
      "FTP",
      "SMTP"
    ],
    "correctAnswer": "NTP",
    "feedback": "NTP (Network Time Protocol) ist das Standardprotokoll zur Synchronisation der Uhren von Computersystemen über ein Netzwerk. (Siehe Lynis Report)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist 'Microservices-Architektur'?",
    "options": [
      "Eine Architektur, bei der alle Funktionen einer Anwendung in einem einzigen, großen Codeblock gebündelt sind",
      "Eine Architektur, bei der eine Anwendung als Sammlung kleiner, unabhängiger Dienste entwickelt wird, die jeweils ihre eigenen Prozesse und Kommunikationsmechanismen haben",
      "Eine Architektur, die nur für Mikrocontroller verwendet wird",
      "Eine Architektur, die nur statische Webseiten liefert"
    ],
    "correctAnswer": "Eine Architektur, bei der eine Anwendung als Sammlung kleiner, unabhängiger Dienste entwickelt wird, die jeweils ihre eigenen Prozesse und Kommunikationsmechanismen haben",
    "feedback": "Microservices sind ein Architekturansatz, bei dem eine große Anwendung in kleine, unabhängige Dienste zerlegt wird, die jeweils für eine spezifische Geschäftsfunktion verantwortlich sind und über APIs kommunizieren. (Siehe Softwareentwicklung)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'Zentralen Log-Servers'?",
    "options": [
      "Logs auf jedem Server einzeln prüfen",
      "Alle Log-Dateien von verschiedenen Systemen an einem zentralen Ort sammeln und speichern",
      "Logs löschen, um Speicherplatz zu sparen",
      "Nur Fehlermeldungen protokollieren"
    ],
    "correctAnswer": "Alle Log-Dateien von verschiedenen Systemen an einem zentralen Ort sammeln und speichern",
    "feedback": "Ein zentraler Log-Server sammelt Log-Daten von allen Systemen in einem Netzwerk, was die Überwachung, Fehlerbehebung und Sicherheitsanalyse erheblich vereinfacht und verbessert. (Siehe Lynis Report)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Threat Intelligence' in der IT-Sicherheit?",
    "options": [
      "Das Verbreiten von Drohungen",
      "Das Sammeln und Analysieren von Informationen über aktuelle und potenzielle Bedrohungen, um fundierte Sicherheitsentscheidungen zu treffen",
      "Das Blockieren aller Internetverbindungen",
      "Das Scannen von Festplatten nach Viren"
    ],
    "correctAnswer": "Das Sammeln und Analysieren von Informationen über aktuelle und potenzielle Bedrohungen, um fundierte Sicherheitsentscheidungen zu treffen",
    "feedback": "Threat Intelligence bietet evidenz-basierte Wissen über externe Bedrohungen, einschließlich Angreifer, deren Motive und Methoden, um eine proaktive Verteidigung zu ermöglichen. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'ITIL Service Desk'?",
    "options": [
      "Der Ort, an dem Hardware repariert wird",
      "Die zentrale Anlaufstelle für Benutzer bei allen IT-bezogenen Anfragen, Problemen und Serviceanforderungen",
      "Ein Team von Softwareentwicklern",
      "Eine Abteilung für Marketing und Vertrieb"
    ],
    "correctAnswer": "Die zentrale Anlaufstelle für Benutzer bei allen IT-bezogenen Anfragen, Problemen und Serviceanforderungen",
    "feedback": "Der Service Desk ist die Single Point of Contact (SPOC) zwischen dem Service Provider und dem Service Consumer und managt Incidents und Service Requests. (Siehe ITIL Foundation)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist ein 'Blue/Green Deployment' in der Softwarebereitstellung?",
    "options": [
      "Ein Deployment nur für blaue oder grüne Anwendungen",
      "Eine Bereitstellungsmethode, bei der zwei identische Produktionsumgebungen (Blue und Green) verwendet werden, um Risiken bei Updates zu minimieren",
      "Das Installieren von Software auf zwei getrennten Servern",
      "Das Manuelle Kopieren von Dateien"
    ],
    "correctAnswer": "Eine Bereitstellungsmethode, bei der zwei identische Produktionsumgebungen (Blue und Green) verwendet werden, um Risiken bei Updates zu minimieren",
    "feedback": "Blue/Green Deployment ist eine Strategie, bei der zwei Umgebungen parallel betrieben werden, um einen sofortigen Rollback bei Fehlern zu ermöglichen und Ausfallzeiten zu eliminieren. (Siehe DevOps)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck von 'Geofencing' im Kontext von IoT-Geräten?",
    "options": [
      "Einen virtuellen Zaun um physische Objekte ziehen",
      "Das Erstellen eines virtuellen geografischen Bereichs, der Aktionen auslöst, wenn ein Gerät ihn betritt oder verlässt",
      "Die drahtlose Verbindung zwischen Geräten verbessern",
      "Das GPS-Signal blockieren"
    ],
    "correctAnswer": "Das Erstellen eines virtuellen geografischen Bereichs, der Aktionen auslöst, wenn ein Gerät ihn betritt oder verlässt",
    "feedback": "Geofencing ist eine ortsbezogene Technologie, die einen virtuellen geografischen Bereich definiert und Aktionen auslöst, wenn ein mobiles Gerät diesen Bereich betritt oder verlässt. (Siehe LF07)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Gamification' in der IT?",
    "options": [
      "Das Spielen von Videospielen am Arbeitsplatz",
      "Die Anwendung von spielerischen Elementen und Spieldesign-Techniken in nicht-spielerischen Kontexten, um Engagement und Motivation zu fördern",
      "Das Erstellen von Spielen",
      "Die Simulation von Computerspielen auf Servern"
    ],
    "correctAnswer": "Die Anwendung von spielerischen Elementen und Spieldesign-Techniken in nicht-spielerischen Kontexten, um Engagement und Motivation zu fördern",
    "feedback": "Gamification nutzt Elemente aus Spielen (Punkte, Badges, Bestenlisten), um Benutzer in nicht-spielerischen Kontexten zu motivieren, Ziele zu erreichen. (Siehe IT-Wissen Test)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck des 'Commit'-Befehls in Git?",
    "options": [
      "Dateien löschen",
      "Änderungen lokal im Repository speichern",
      "Änderungen auf einen Remote-Server senden",
      "Eine neue Branch erstellen"
    ],
    "correctAnswer": "Änderungen lokal im Repository speichern",
    "feedback": "Der 'git commit'-Befehl speichert die Änderungen von der Staging Area dauerhaft im lokalen Repository. (Siehe Versionskontrolle)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Hauptvorteil eines 'Thin Clients'?",
    "options": [
      "Sehr hohe Rechenleistung lokal",
      "Niedriger Energieverbrauch und zentrale Verwaltung",
      "Hoher Preis",
      "Viele bewegliche Teile"
    ],
    "correctAnswer": "Niedriger Energieverbrauch und zentrale Verwaltung",
    "feedback": "Thin Clients sind kostengünstige, energieeffiziente Endgeräte mit minimaler lokaler Rechenleistung, die stark auf einen zentralen Server angewiesen sind und sich leicht zentral verwalten lassen. (Siehe Client-Server)",
    "difficulty": "medium"
  },
  {
    "question": "Welcher Angreifertyp wird als 'Script Kiddie' bezeichnet?",
    "options": [
      "Ein sehr erfahrener Hacker",
      "Ein Angreifer, der vorgefertigte Skripte oder Tools ohne tiefes Verständnis nutzt",
      "Ein Entwickler von Sicherheits-Skripten",
      "Ein Hacker, der nur in Skriptsprachen programmiert"
    ],
    "correctAnswer": "Ein Angreifer, der vorgefertigte Skripte oder Tools ohne tiefes Verständnis nutzt",
    "feedback": "Ein Script Kiddie ist eine Person, die vorgefertigte Hacking-Tools und Skripte benutzt, ohne die zugrunde liegenden Mechanismen vollständig zu verstehen, und oft nur Schaden anrichten will. (Siehe IT-Sicherheit)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist 'Big Data'?",
    "options": [
      "Eine große Datenbank",
      "Sehr große und komplexe Datensätze, die mit traditionellen Datenverarbeitungswerkzeugen schwer zu verarbeiten sind",
      "Daten, die nur aus Zahlen bestehen",
      "Ein Dateisystem für große Dateien"
    ],
    "correctAnswer": "Sehr große und komplexe Datensätze, die mit traditionellen Datenverarbeitungswerkzeugen schwer zu verarbeiten sind",
    "feedback": "Big Data bezieht sich auf extrem große Datenmengen, die sich schnell ändern (Velocity), eine große Vielfalt (Variety) haben und deren Volumen (Volume) enorm ist, was besondere Technologien zur Analyse erfordert. (Siehe LF08)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck eines 'Zertifizierungsdienstes' (CA - Certificate Authority)?",
    "options": [
      "Einen Server neu starten",
      "Digitale Zertifikate ausstellen, signieren und verwalten",
      "Hardware reparieren",
      "Passwörter generieren"
    ],
    "correctAnswer": "Digitale Zertifikate ausstellen, signieren und verwalten",
    "feedback": "Eine Zertifizierungsstelle (CA) ist eine vertrauenswürdige Entität in einer PKI, die digitale Zertifikate ausstellt und deren Gültigkeit bestätigt. (Siehe SSL/TLS)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Agile Softwareentwicklung'?",
    "options": [
      "Ein starrer, sequenzieller Entwicklungsprozess",
      "Eine iterative und inkrementelle Entwicklungsmethode, die schnelle Anpassung an Änderungen ermöglicht",
      "Eine Methode, die nur einmal pro Jahr ein Update liefert",
      "Eine Entwicklungsmethode ohne Kundeneinbindung"
    ],
    "correctAnswer": "Eine iterative und inkrementelle Entwicklungsmethode, die schnelle Anpassung an Änderungen ermöglicht",
    "feedback": "Agile Methoden (z.B. Scrum, Kanban) betonen iterative Entwicklung, Zusammenarbeit, schnelle Anpassung an Änderungen und regelmäßiges Feedback. (Siehe Projektmanagement)",
    "difficulty": "hard"
  },
  {
    "question": "Welches Protokoll wird für den sicheren Fernzugriff auf Kommandozeilenebene verwendet?",
    "options": [
      "Telnet",
      "FTP",
      "SSH",
      "HTTP"
    ],
    "correctAnswer": "SSH",
    "feedback": "SSH (Secure Shell) ist ein kryptografisches Netzwerkprotokoll, das einen sicheren Datenkanal über ein ungesichertes Netzwerk für den Fernzugriff auf Server und Dateitransfer bereitstellt. (Siehe SSH-Härtung)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist 'Datenvalidierung'?",
    "options": [
      "Daten löschen",
      "Die Überprüfung der Richtigkeit, Vollständigkeit und Konsistenz von Daten",
      "Daten verschlüsseln",
      "Daten an Dritte verkaufen"
    ],
    "correctAnswer": "Die Überprüfung der Richtigkeit, Vollständigkeit und Konsistenz von Daten",
    "feedback": "Datenvalidierung ist der Prozess der Überprüfung, ob eingegebene oder vorhandene Daten bestimmte Kriterien erfüllen und für die beabsichtigte Verwendung geeignet sind. (Siehe LF05)",
    "difficulty": "medium"
  },
  {
    "question": "Welcher Begriff beschreibt eine absichtliche Fehlkonfiguration in der Sicherheit, die als 'Hintertür' dienen kann?",
    "options": [
      "Update",
      "Zero-Day",
      "Backdoor",
      "Patch"
    ],
    "correctAnswer": "Backdoor",
    "feedback": "Eine Backdoor ist eine versteckte Methode zum Umgehen der normalen Authentifizierung, um den Fernzugriff auf ein Computersystem zu ermöglichen, oft für böswillige Zwecke. (Siehe IT-Sicherheit)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck eines 'SIEM' (Security Information and Event Management) System?",
    "options": [
      "Ein System zur Verwaltung von Passwörtern",
      "Ein System zur Sammlung und Korrelation von Sicherheitsereignisdaten aus verschiedenen Quellen zur Analyse",
      "Ein reiner Virenschutz",
      "Ein System zur Hardware-Überwachung"
    ],
    "correctAnswer": "Ein System zur Sammlung und Korrelation von Sicherheitsereignisdaten aus verschiedenen Quellen zur Analyse",
    "feedback": "Ein SIEM-System konsolidiert und analysiert Sicherheitswarnungen und Log-Daten aus dem gesamten Netzwerk, um Sicherheitsvorfälle zu erkennen und darauf zu reagieren. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Hauptzweck von 'Penetration Testing'?",
    "options": [
      "Das System langsamer machen",
      "Sicherheitslücken in einem System durch simulierte Angriffe finden",
      "Den Arbeitsspeicher leeren",
      "Neue Software entwickeln"
    ],
    "correctAnswer": "Sicherheitslücken in einem System durch simulierte Angriffe finden",
    "feedback": "Ein Penetrationstest ist ein autorisierter simulierter Cyberangriff auf ein Computersystem, eine Anwendung oder ein Netzwerk, der darauf abzielt, ausnutzbare Schwachstellen zu finden. (Siehe LF11b)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Zweck eines 'Firewall-Regelwerks'?",
    "options": [
      "Den Server neu starten",
      "Den Zugang zu bestimmten Ports und Diensten basierend auf vordefinierten Regeln zu steuern",
      "Dateien komprimieren",
      "Den Netzwerkverkehr analysieren"
    ],
    "correctAnswer": "Den Zugang zu bestimmten Ports und Diensten basierend auf vordefinierten Regeln zu steuern",
    "feedback": "Ein Firewall-Regelwerk (Regelsatz) definiert, welcher Netzwerkverkehr basierend auf Kriterien wie Quell-IP, Ziel-IP, Portnummer oder Protokoll erlaubt oder blockiert wird. (Siehe UFW)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist der Zweck von 'SNMP' (Simple Network Management Protocol)?",
    "options": [
      "Dateien verschlüsseln",
      "Netzwerkgeräte mit Strom versorgen",
      "Netzwerkgeräte verwalten und überwachen",
      "E-Mails versenden"
    ],
    "correctAnswer": "Netzwerkgeräte verwalten und überwachen",
    "feedback": "SNMP ist ein Standardprotokoll für die Verwaltung von Geräten in IP-Netzwerken, einschließlich Router, Switches, Server und Workstations. (Siehe LF09)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist 'Phishing'?",
    "options": [
      "Ein Netzwerkprotokoll",
      "Eine Methode zum Finden von Bugs in Software",
      "Eine Social-Engineering-Technik, die darauf abzielt, sensible Informationen durch betrügerische Nachrichten zu erlangen",
      "Ein Dateisystemtyp"
    ],
    "correctAnswer": "Eine Social-Engineering-Technik, die darauf abzielt, sensible Informationen durch betrügerische Nachrichten zu erlangen",
    "feedback": "Phishing ist eine Art von Cyberangriff, bei dem Angreifer sich als vertrauenswürdige Entitäten ausgeben, um Opfer zur Preisgabe sensibler Daten zu verleiten. (Siehe LF04)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein 'Incident Response Plan'?",
    "options": [
      "Ein Plan zur Installation von Software",
      "Ein Plan zur Fehlerbehebung bei Hardware",
      "Ein dokumentierter Prozess, der die Schritte zur Reaktion auf und zur Bewältigung eines Sicherheitsvorfalls festlegt",
      "Ein Plan zur Netzwerkplanung"
    ],
    "correctAnswer": "Ein dokumentierter Prozess, der die Schritte zur Reaktion auf und zur Bewältigung eines Sicherheitsvorfalls festlegt",
    "feedback": "Ein Incident Response Plan definiert die Schritte, die ein Unternehmen unternehmen muss, um einen Sicherheitsvorfall zu erkennen, einzudämmen, zu beheben und sich davon zu erholen. (Siehe LF11b)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist 'Business Intelligence' (BI)?",
    "options": [
      "Die Verwaltung von Geschäftsbeziehungen",
      "Die Sammlung, Analyse und Präsentation von Geschäftsdaten, um fundierte Entscheidungen zu treffen",
      "Das Erstellen von Geschäftsplänen",
      "Das Management von Mitarbeiterleistungen"
    ],
    "correctAnswer": "Die Sammlung, Analyse und Präsentation von Geschäftsdaten, um fundierte Entscheidungen zu treffen",
    "feedback": "Business Intelligence nutzt Datenanalysen, um Unternehmen Einblicke in ihre Geschäftsprozesse zu geben und strategische Entscheidungen zu unterstützen. (Siehe LF08)",
    "difficulty": "hard"
  },
  {
    "question": "Was ist der Zweck einer 'Testumgebung' in der Softwareentwicklung?",
    "options": [
      "Software direkt im Live-System testen",
      "Eine isolierte Umgebung, in der Software vor der Veröffentlichung getestet wird, um Fehler und Probleme zu finden",
      "Ein Ort, um fertige Software zu speichern",
      "Eine Umgebung nur für das Schreiben von Code"
    ],
    "correctAnswer": "Eine isolierte Umgebung, in der Software vor der Veröffentlichung getestet wird, um Fehler und Probleme zu finden",
    "feedback": "Eine Testumgebung ist eine separate Umgebung, die der Produktionsumgebung ähnelt und zur Validierung von Software vor dem Rollout verwendet wird, um Risiken zu minimieren. (Siehe Homelab Projekt)",
    "difficulty": "easy"
  },
  {
    "question": "Was ist ein 'Vulnerability Scanner'?",
    "options": [
      "Ein Gerät, das Viren findet",
      "Ein Tool, das Systeme auf bekannte Sicherheitslücken und Fehlkonfigurationen prüft",
      "Ein Gerät zur Netzwerküberwachung",
      "Ein Tool zum Löschen von Dateien"
    ],
    "correctAnswer": "Ein Tool, das Systeme auf bekannte Sicherheitslücken und Fehlkonfigurationen prüft",
    "feedback": "Ein Vulnerability Scanner (Schwachstellen-Scanner) automatisiert die Suche nach bekannten Sicherheitslücken in Systemen und Anwendungen, um diese beheben zu können. (Siehe LF04)",
    "difficulty": "medium"
  },
  {
    "question": "Was ist der Unterschied zwischen einem 'Webserver' und einem 'Webbrowser'?",
    "options": [
      "Ein Webserver zeigt Webseiten an, ein Webbrowser speichert sie",
      "Ein Webserver speichert Webseiten, ein Webbrowser fordert sie an und zeigt sie an",
      "Ein Webbrowser ist eine Hardware, ein Webserver ist Software",
      "Es gibt keinen Unterschied"
    ],
    "correctAnswer": "Ein Webserver speichert Webseiten, ein Webbrowser fordert sie an und zeigt sie an",
    "feedback": "Ein Webserver stellt Webseiten und Inhalte bereit. Ein Webbrowser ist eine Client-Software, die diese Inhalte anfordert, empfängt und darstellt. (Siehe Apache)",
    "difficulty": "easy"
  }
];
