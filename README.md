# Sviluppo Basilicata - Frontend

Frontend Next.js per il portale istituzionale di Sviluppo Basilicata, ente strumentale della Regione Basilicata.

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Linguaggio**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

## 📦 Installazione

```bash
# Clona il repository
git clone https://github.com/egravela/basilicata-svilupppo.git
cd basilicata-svilupppo/frontend

# Installa le dipendenze
npm install

# Copia il file di environment
cp .env.example .env.local

# Modifica .env.local con i tuoi valori
```

## ⚙️ Configurazione

Crea un file `.env.local` nella root del progetto:

```env
# WordPress API
NEXT_PUBLIC_WORDPRESS_API_URL=https://emanueleg51.sg-host.com/wp-json

# Site URL
NEXT_PUBLIC_SITE_URL=https://sviluppobasilicata.it

# Revalidation time in seconds
REVALIDATE_TIME=60
```

## 🛠️ Sviluppo

```bash
# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build

# Avvia in produzione
npm start

# Lint
npm run lint
```

## 📁 Struttura del Progetto

```
src/
├── app/                    # App Router pages
│   ├── incentivi/          # Pagine incentivi
│   ├── progetti/           # Pagine progetti
│   ├── news/               # Pagine news
│   ├── eventi/             # Pagine eventi
│   ├── societa-trasparente/ # Società Trasparente (ANAC)
│   ├── ricerca/            # Ricerca globale
│   └── ...                 # Altre pagine
├── components/
│   ├── layout/             # Header, Footer, Navigation
│   ├── ui/                 # Componenti UI riutilizzabili
│   └── features/           # Componenti specifici per sezione
└── lib/
    ├── api/                # Client API per WordPress
    ├── types/              # TypeScript types
    └── utils/              # Utility functions
```

## 🎨 Design System

Colori istituzionali della Regione Basilicata:

| Colore | Hex | Uso |
|--------|-----|-----|
| Primary | `#4274BE` | Azioni principali, link |
| Accent | `#6EC1E4` | Accenti, hover |
| Institutional | `#003E58` | Header, Footer |
| Success | `#059669` | Stati aperti |
| Destructive | `#dc2626` | Stati chiusi |
| Text | `#7A7A7A` | Testo secondario |
| Secondary | `#54595F` | Testo principale |

Font: **Titillium Web** (Google Fonts)

## ♿ Accessibilità

Il sito è conforme alle linee guida WCAG 2.1 AA:

- ✅ Struttura semantica HTML
- ✅ Navigazione da tastiera
- ✅ Contrasto colori >= 4.5:1
- ✅ Skip links
- ✅ Focus visibile
- ✅ ARIA labels
- ✅ Supporto reduced motion

## 🚀 Deploy su Vercel

1. Collega il repository GitHub a Vercel
2. Configura le variabili d'ambiente:
   - `NEXT_PUBLIC_WORDPRESS_API_URL`
   - `NEXT_PUBLIC_SITE_URL`
   - `REVALIDATE_TIME`
3. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/egravela/basilicata-svilupppo)

## 📄 Licenza

© 2024 Sviluppo Basilicata - Tutti i diritti riservati
