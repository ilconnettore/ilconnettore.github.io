---
title: Cookie policy
permalink: /cookie/
---
*Ultimo aggiornamento: {{ site.time | date: "%d/%m/%Y" }}*

I cookie sono piccoli file che un sito salva nel tuo browser.

{% if site.adsense_client and site.adsense_client != "" %}
**{{ site.title }}** non usa cookie propri. Usa però cookie di terze parti per la **pubblicità di Google AdSense**.

- **Cookie tecnici e di consenso:** servono a ricordare le tue scelte sui cookie. Non richiedono consenso.
- **Cookie pubblicitari di Google:** servono a mostrare annunci e a misurarne l'efficacia, e possono essere usati per annunci personalizzati. **Vengono usati solo se dai il consenso** dal banner che compare alla prima visita.

Puoi cambiare le tue scelte in qualsiasi momento dal link "Privacy e cookie" del banner, oppure cancellando i cookie dal tuo browser. Per saperne di più: [come Google utilizza i cookie](https://policies.google.com/technologies/cookies?hl=it) e [impostazioni annunci di Google](https://adssettings.google.com).
{% else %}
**{{ site.title }} non usa cookie**: né propri, né di profilazione, né di statistiche o pubblicità. Per questo non vedi nessun banner dei cookie.
{% if site.goatcounter and site.goatcounter != "" %}
Le statistiche delle visite sono raccolte con GoatCounter, che **non usa cookie** e non salva nulla nel tuo browser.
{% endif %}
Se in futuro aggiungeremo servizi che usano cookie (per esempio la pubblicità), aggiorneremo questa pagina e ti chiederemo il consenso quando sarà necessario.
{% endif %}

Per sapere come trattiamo i dati personali, leggi l'[informativa sulla privacy]({{ '/privacy/' | relative_url }}).
