# Il Connettore — come funziona il sito

## In breve
- Il sito è fatto di semplici file di testo. **GitHub** (gratis) li trasforma in pagine web e li pubblica.
- Gli articoli si scrivono da un **pannello di scrittura** (Pages CMS, gratis): titolo, categoria, foto, testo, "Salva". Dopo 1–2 minuti l'articolo è online.
- L'articolo più recente va da solo in cima alla prima pagina; i precedenti scivolano sotto.
- Il dominio **ilconnettore.com** è su IONOS e punta al sito su GitHub.

## Cosa c'è in questa cartella
| File / cartella | A cosa serve |
|---|---|
| `_posts/` | Gli articoli (uno per file). Si gestiscono dal pannello. |
| `assets/img/articoli/` | Le foto caricate dal pannello. |
| `chi-siamo.md`, `contatti.md` | Pagine Chi siamo e Contatti. |
| `privacy.md`, `cookie.md` | Privacy e cookie (si aggiornano da sole in base alle impostazioni). |
| `_config.yml` | **Impostazioni**: email, titolare, AdSense, newsletter, social. |
| `_data/categorie.yml` | Nomi e colori delle categorie. |
| `.pages.yml` | Configurazione del pannello di scrittura (file nascosto). |
| `_layouts/`, `_includes/`, `assets/css`, `assets/js` | Grafica e funzionamento. Non serve toccarli. |

## Impostazioni da completare (in `_config.yml`)
- `titolare:` il tuo nome e cognome (obbligatorio per la pagina Privacy).
- `email:` l'indirizzo pubblico di contatto, quando ci sarà.
- `adsense_client` e gli `adsense_slot_...`: quando Google AdSense approva il sito.
- `newsletter_action`: quando scegliamo il servizio di newsletter.

## Messa online (una volta sola)
1. Crea un account gratuito su **github.com**.
2. Crea un repository **pubblico** chiamato esattamente `TUONOMEUTENTE.github.io`.
3. Carica il contenuto di questa cartella `sito` (prima, nel Finder, premi **⌘ Cmd + ⇧ Shift + .** per vedere anche il file nascosto `.pages.yml`).
4. Settings → Pages → Source: *Deploy from a branch*, branch `main`, cartella `/ (root)`.
5. Dopo 1–2 minuti il sito è su `https://TUONOMEUTENTE.github.io`.
6. Collegamento del dominio (Settings → Pages → Custom domain: `ilconnettore.com`) e, su IONOS, record DNS:
   - `A` per `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` per `www` → `TUONOMEUTENTE.github.io`
   - poi spunta **Enforce HTTPS** su GitHub.
7. Pannello di scrittura: vai su **app.pagescms.org**, entra con GitHub e scegli il repository.

## Scrivere un articolo
app.pagescms.org → **Articoli** → **Nuovo articolo** → compila titolo, categoria, sommario, (foto), testo → **Salva**. Online in 1–2 minuti.
