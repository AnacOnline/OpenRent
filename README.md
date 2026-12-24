# OpenRent AI

**OpenRent AI** is an ephemeral, bring-your-own-key chat client for frontier AI models. Add your own API key, talk to GPT-4o, Claude, Gemini, Llama, Mistral and more inside a single modal — then close it and leave no trace.

No accounts. No cookies. No stored conversations. No backend.

🔗 **Live site:** https://anaconline.github.io/OpenRent/

---

## What it does

- **Bring your own API key** — use OpenAI, Anthropic, Google Gemini, Groq, OpenRouter, Mistral AI or any OpenAI-compatible endpoint (Ollama, LM Studio, vLLM, LiteLLM, Together, Fireworks…).
- **Ephemeral chat modal** — conversation state lives in React state inside the modal. Closing the modal, pressing **New chat** or refreshing the tab clears the thread. Nothing is written to `localStorage`, cookies or a server.
- **Keys stay in memory** — your API key is kept in the tab's memory only and disappears on refresh. Requests go straight from your browser to the provider over HTTPS.
- **Crypto Rental Pass (advertisement preview)** — a planned package for renting pooled access to AI models with crypto. **Hedera (HBAR)** is a supported payment option alongside Bitcoin (BTC), Ethereum (ETH), Tether (USDT) and USD Coin (USDC). The pass is **not on sale yet** and no payments or wallet connections are collected anywhere on the site.
- **Future OpenRent hosted provider** — reserved as a `comingSoon` entry in the provider registry (`src/config/aiProviders.js`); the modal is built to accept it without redesign.

---

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing page — hero, how it works, popular models, ephemeral-by-design, crypto rental advertisement |
| `/models` | Model catalog grouped by provider; clicking a model opens the chat modal pre-configured |
| `/features` | Product capabilities and the OpenRent promise |
| `/technology` | Request flow, architecture pillars and browser-side code sample |
| `/pricing` | Free BYOK plan, Crypto Rental Pass preview (Hedera HBAR supported), hosted/teams, FAQ |
| `/about` | Story, values, roadmap and team |
| `/blog` | Journal with search and topic filters |
| `/careers` | Open roles with team filters and perks |
| `/security` | Security & privacy model, honest limits of a browser-only client |
| `/contact` | Contact channels and browser-only contact form |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |

Legacy routes (`/Demo`, `/get-started`, `/Dashboard`, `/admin_dashboard`, `/services`) redirect to the new pages.

---

## How a message travels

1. You pick a provider, paste your API key and confirm a model in the chat modal.
2. `src/lib/aiClient.js` adapts the conversation to the provider's API dialect:
   - **OpenAI-compatible** → `POST {baseUrl}/chat/completions` with `Authorization: Bearer …`
   - **Anthropic** → `POST https://api.anthropic.com/v1/messages` with `x-api-key` and the browser-access header
   - **Google Gemini** → `POST …/models/{model}:generateContent?key=…`
3. Your browser calls the provider directly. There is no OpenRent backend in the middle.
4. The reply renders in the thread and stays in component state until you close the modal, press **New chat** or refresh.

---

## Tech stack

- **React 18** + **Vite 7**
- **React Router 6** (`HashRouter`, so GitHub Pages deep links work)
- **gh-pages** for deployment
- Plain CSS with a custom design system in `src/index.css` + per-page stylesheets in `src/Styles/`
- Google Fonts: *Plus Jakarta Sans* (UI) and *Space Grotesk* (mono/labels)

The old Hedera smart-contract integration (`ethers`, `js-sha256`, contract ABIs, wallet login and dashboards) has been removed. Hedera remains only as a **supported payment option** in the planned crypto rental pass advertising.

---

## Project structure

```
OpenRent/
├── index.html                    # Meta, fonts, favicon
├── public/
│   └── favicon.svg
├── src/
│   ├── main.jsx                  # Entry (HashRouter)
│   ├── App.jsx                   # Routes + ChatModalProvider
│   ├── index.css                 # Design tokens + shared styles
│   ├── config/
│   │   └── aiProviders.js        # Provider presets (add providers here)
│   ├── lib/
│   │   └── aiClient.js           # Browser-side provider request adapters
│   ├── Components/
│   │   ├── ChatModal.jsx         # API-key setup + ephemeral chat modal
│   │   ├── Navbar.jsx / Footer.jsx
│   │   ├── LandingPage.jsx / Models.jsx
│   │   ├── Features.jsx / Technology.jsx / Pricing.jsx
│   │   ├── AboutUs.jsx / Blog.jsx / Careers.jsx
│   │   ├── Contact.jsx / Security.jsx
│   │   └── Privacy.jsx / Terms.jsx
│   └── Styles/                   # CSS per page/component
└── package.json
```

---

## Adding a provider

Edit `src/config/aiProviders.js` and append an object to `PROVIDERS`:

```js
{
  id: 'myprovider',
  name: 'My Provider',
  tagline: 'Short description',
  mark: 'M',
  accent: '#123456',
  textOnAccent: '#ffffff',
  apiStyle: 'openai',            // 'openai' | 'anthropic' | 'gemini'
  baseUrl: 'https://api.example.com/v1',
  defaultModel: 'my-model',
  models: ['my-model', 'my-other-model'],
  keyPlaceholder: 'sk-...',
  docsUrl: 'https://example.com/keys',
}
```

`Models` and the chat modal read from this registry automatically.

---

## Local development

```bash
npm install
npm run dev       # start Vite dev server
npm run lint      # run ESLint
npm run build     # production build to dist/
npm run preview   # preview the production build
```

> **Note on API keys:** the chat modal calls providers directly from the browser. Some providers may require a key with browser/CORS access enabled (Anthropic is called with `anthropic-dangerous-direct-browser-access: true`). For providers that block browser origins, use the **Custom endpoint** preset with your own OpenAI-compatible proxy.

---

## Deployment

The site is published to GitHub Pages from the `gh-pages` branch at https://anaconline.github.io/OpenRent/ (Vite `base` is `/OpenRent/`).

```bash
npm run deploy    # builds and pushes dist/ to the gh-pages branch
git push origin main
```

---

## Disclaimer

The **Crypto Rental Pass** and any crypto rental packages shown on this site are advertising previews only. They are not on sale, no payments are collected, and no wallet connection is requested. Prices and supported assets (including Hedera HBAR) are indicative and subject to change. See `/terms` and `/privacy` for details.

## Educational Product Disclaimer

  The Crypto Rental Pass and all crypto rental packages displayed on this website are presented strictly as educational and informational previews. They are intended to demonstrate hypothetical cryptocurrency rental concepts, digital asset pricing models, and potential use cases for educational purposes only.

  These are not products or services currently offered for sale. No purchases or payments are accepted, no cryptocurrency transactions are conducted, and no wallet connection is requested or required.

  All displayed prices, rental packages, and supported digital assets, including Hedera (HBAR), are illustrative, indicative, and subject to change. Nothing displayed constitutes an offer to sell, an investment opportunity, or financial advice.

  For additional information, please review our Terms and Privacy Policy.