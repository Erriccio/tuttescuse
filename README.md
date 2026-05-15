# TUTTESCUSE

TUTTESCUSE e' un sito web che genera scuse adatte a una situazione descritta dall'utente.

L'utente scrive il contesto, sceglie il tono e il numero di scuse desiderate. Il sito invia la richiesta a JadGPT e mostra risposte pronte da copiare.

## Funzionalita'

- Generazione di 1, 3 o 5 scuse.
- Toni disponibili: credibile, elegante e divertente.
- Risposte copiabili con un click.
- Layout responsive per PC, tablet e telefono.
- Collegamento AI tramite JadGPT.
- Privacy Policy e Cookie Policy incluse.
- Nessun cookie, analytics o tracciamento lato sito.

## Powered by

Il progetto usa JadGPT per generare le risposte:

```text
https://jadgpt.onrender.com/chat
```

## Come provarlo in locale

Apri la cartella del progetto e avvia un piccolo server locale:

```bash
python3 -m http.server 4174 --bind 127.0.0.1
```

Poi visita:

```text
http://127.0.0.1:4174/
```

## File principali

- `index.html` - struttura della pagina principale.
- `styles.css` - stile e layout responsive.
- `app.js` - logica di generazione, collegamento a JadGPT e fallback locale.
- `privacy.html` - Privacy Policy.
- `cookie.html` - Cookie Policy.

## Privacy

TUTTESCUSE non salva dati degli utenti, non crea account, non usa cookie e non integra strumenti analytics.

Quando l'utente genera una scusa, il testo inserito viene inviato a JadGPT solo per ottenere la risposta AI. TUTTESCUSE non archivia il testo e non crea profili utente.

## Verifica tecnica

Per verificare il comportamento:

1. Apri gli strumenti sviluppatore del browser.
2. Vai nella scheda `Network`.
3. Premi `Genera scuse`.
4. Controlla che la richiesta principale sia verso `https://jadgpt.onrender.com/chat`.
5. Vai in `Application` / `Storage` e verifica che il sito non imposti cookie, localStorage o sessionStorage.

## Licenza

Progetto personale. Aggiungi qui una licenza se vuoi pubblicarlo come open source.
