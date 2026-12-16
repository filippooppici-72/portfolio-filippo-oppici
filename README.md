# Portfolio Filippo Oppici

Sito portfolio personale: Home, Lavori, UGC, Chi sono, Contatti.
Pubblicato su Vercel, collegato a questa repository: ogni modifica su `main` va online da sola in circa un minuto.

## Modificare i testi (senza codice)

1. Apri la pagina **`/admin`** del sito pubblicato.
2. La prima volta collega GitHub seguendo le istruzioni nella pagina: serve un token personale (fine-grained) con permesso *Contents: Read and write* solo su questa repository. Il token resta salvato solo nel tuo browser.
3. Modifica i campi (sottotitolo hero, pulsante, contatti, link dei reel, descrizioni dei case study) e premi **Salva e pubblica**.
4. Il salvataggio crea un commit su GitHub; Vercel ripubblica automaticamente. Dopo circa un minuto ricarica il sito.

In alternativa puoi modificare a mano il file `content.json` qui su GitHub: è lo stesso file che il pannello aggiorna.

## Come funziona

- `index.html` — il sito (design, pagine, cerchio 3D dei reel, loghi animati).
- `content.json` — i contenuti editabili dal pannello: testi hero, contatti, link reel, descrizioni case study.
- `content-loader.js` — applica `content.json` alla pagina; se il file non si carica, restano i testi incorporati.
- `admin/index.html` — pannello di modifica. Nessuna password del sito: scrive su GitHub con il token personale di Filippo, salvato solo nel suo browser.
- `assets-src/*.b64` — foto, loghi e CV in formato codificato (il caricamento iniziale su GitHub accettava solo file di testo).
- `build.mjs` — script di build eseguito da Vercel: assembla `dist/` e decodifica gli asset in `dist/assets/` come file veri (jpg/pdf).
- `vercel.json` — configurazione deploy: build `node build.mjs`, output `dist/`.

## Deploy

Vercel è collegato a questa repository (branch `main` = produzione). Non serve fare nulla a mano: push su `main` → nuovo deploy.

Per modifiche strutturali (nuove sezioni, nuove foto, design) si lavora sul codice e si fa push, oppure si chiede a Muse.
