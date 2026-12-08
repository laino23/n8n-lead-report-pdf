# Lead Report PDF – n8n + Gotenberg

Report **PDF** dei lead generato in automatico ogni lunedì mattina: KPI in alto, tabella ordinata per score, priorità colorate.
Tutto in locale e gratis: n8n crea l'HTML, **Gotenberg** lo trasforma in PDF.

## Cosa fa

```
Ogni lunedì 8:00 ─┐
                  ├→ Lead → Crea HTML report → HTML → file → Gotenberg → PDF
Avvio manuale ────┘
```

Il report contiene:

- **KPI:** lead totali, priorità alta, priorità media, score medio
- **Tabella:** azienda e settore, città, contatti, score, priorità (verde / arancione / grigio)
- Formato **A4**, pronto da stampare o inviare via email / Telegram

## Installazione

1. Avvia Gotenberg:
   ```bash
   docker run --rm -p 3000:3000 gotenberg/gotenberg:8
   ```
2. n8n → **Import from file** → `workflow/lead-report-pdf.json`
3. Esegui **Avvio manuale**: l'ultimo nodo restituisce il PDF.
4. Sostituisci *Lead di esempio* con la tua fonte (Google Sheets, Supabase) e aggiungi l'invio (Email / Telegram *sendDocument*).

> Se n8n gira in Docker, usa `http://gotenberg:3000` o `http://host.docker.internal:3000` al posto di `localhost`.

Template HTML in [`code/build-report.js`](code/build-report.js).
Fa parte di **LeadPilot**, insieme a [n8n-lead-cleaner](https://github.com/laino23/n8n-lead-cleaner) e [n8n-telegram-lead-alert](https://github.com/laino23/n8n-telegram-lead-alert).
