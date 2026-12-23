---
title: Informativa sulla privacy
permalink: /privacy/
---
{% assign titolare = site.titolare %}{% if titolare == nil or titolare == "" %}{% assign titolare = "[nome e cognome del titolare]" %}{% endif %}
*Ultimo aggiornamento: {{ site.time | date: "%d/%m/%Y" }}*

Questa pagina spiega quali dati personali vengono trattati quando visiti **{{ site.title }}** ({{ site.url }}), ai sensi del Regolamento (UE) 2016/679 ("GDPR").

## Titolare del trattamento
Il titolare del trattamento è **{{ titolare }}**{% if site.email and site.email != "" %}, contattabile all'indirizzo [{{ site.email }}](mailto:{{ site.email }}){% endif %}.

## Quali dati raccogliamo

**Dati di navigazione.** Il sito è ospitato da GitHub Pages (GitHub Inc.). Come ogni servizio di hosting, per motivi tecnici e di sicurezza registra alcuni dati delle visite, come l'indirizzo IP, il browser utilizzato e le pagine richieste. Il titolare non usa questi dati per identificare i visitatori. GitHub può trattarli anche negli Stati Uniti, con le garanzie previste dalla normativa europea (Data Privacy Framework UE-USA e clausole contrattuali standard). Maggiori informazioni: [informativa di GitHub](https://docs.github.com/it/site-policy/privacy-policies/github-general-privacy-statement).

**Caratteri tipografici.** I caratteri del sito sono forniti da Bunny Fonts (BunnyWay d.o.o., Slovenia, UE), un servizio che non registra dati personali dei visitatori.

**Pulsanti di condivisione.** I pulsanti "Condividi" sono semplici link: nessun dato viene inviato a WhatsApp, Facebook o X finché non li clicchi.
{% if site.goatcounter and site.goatcounter != "" %}
**Statistiche delle visite.** Per sapere quante persone leggono il sito e quali articoli interessano di più usiamo **GoatCounter** (servizio gestito da Martin Tournoij, Irlanda, con server in Finlandia e Germania). GoatCounter **non usa cookie** e non salva nulla nel tuo browser, **non conserva il tuo indirizzo IP** e non crea profili: registra solo dati aggregati come la pagina visitata, il sito di provenienza, il tipo di browser e il Paese (ricavato dall'indirizzo IP, che non viene memorizzato). I dati non vengono condivisi con terzi. La base giuridica è il legittimo interesse del titolare a conoscere, in forma anonima, l'uso del sito. Maggiori informazioni: [privacy di GoatCounter](https://www.goatcounter.com/help/privacy).
{% endif %}
{% if site.newsletter_action and site.newsletter_action != "" %}
**Newsletter.** Se ti iscrivi alla newsletter, il tuo indirizzo email viene usato solo per inviarti la newsletter. Puoi cancellarti in qualsiasi momento con il link presente in ogni email. La base giuridica è il tuo consenso.
{% endif %}{% if site.adsense_client and site.adsense_client != "" %}
**Pubblicità.** Il sito mostra annunci pubblicitari di Google AdSense (Google Ireland Ltd.). Google può usare cookie e dati di navigazione per mostrare annunci, anche personalizzati, solo dopo il tuo consenso espresso tramite il banner dei cookie. Dettagli nella [Cookie policy]({{ '/cookie/' | relative_url }}) e su [come Google utilizza i dati](https://policies.google.com/technologies/partner-sites?hl=it).
{% endif %}{% if site.email and site.email != "" %}
**Email che ci invii.** Se ci scrivi, useremo il tuo indirizzo e i dati che ci mandi solo per risponderti. Se ci mandi una lettera per la rubrica "Caro Teseo", la pubblichiamo soltanto con il tuo permesso e senza il tuo vero nome. Puoi chiederci di toglierla in qualsiasi momento.
{% endif %}
## Per quanto tempo
I dati sono conservati solo per il tempo necessario agli scopi indicati sopra.

## I tuoi diritti
In ogni momento puoi chiedere di accedere ai tuoi dati, correggerli, cancellarli, limitarne il trattamento, opporti al trattamento o riceverli in un formato portabile (articoli 15–22 del GDPR){% if site.email and site.email != "" %}, scrivendo a [{{ site.email }}](mailto:{{ site.email }}){% endif %}. Hai anche il diritto di presentare reclamo al [Garante per la protezione dei dati personali](https://www.garanteprivacy.it).

## Modifiche
Questa informativa può essere aggiornata. La data in alto indica l'ultima modifica.
