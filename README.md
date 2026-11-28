# Saans Saathi Smog Smart

Build a polished, working MVP web app named "SaansSaathi" with tagline "Breathe smarter. Live safer." for Challenge 6: Urban Air Quality Assistant. The app must directly satisfy ALL challenge requirements: help families and communities navigate severe winter smog and urban air pollution; suggest low-emission daily routines, indoor air quality hacks, and sustainable alternatives tailored to location and lifestyle; clearly explain the direct impact of choices.

CREDIT/SCOPE CONSTRAINT: This is a tiny hackathon MVP. Do NOT add authentication, database, payments, admin, maps, external API integrations, paid services, image generation, or unnecessary pages. Use local React state and localStorage only. No API keys required. Make the main flow work immediately with a Pune demo profile. Do not claim live AQI or real sensor readings. Clearly label AQI as user-entered/demo data and provide a simple manual AQI input with a sample value.

PRODUCT/UI:
- Responsive mobile-first single-page dashboard, clean premium eco-tech look, light warm background, forest green/teal accents, readable typography, subtle cards, minimal illustrations/icons (lucide), polished spacing.
- Header brand SaansSaathi, location selector/input default "Pune, Maharashtra", profile/lifestyle selector (Family with children, Student, Office commuter, Senior citizen), optional household priorities (low budget, respiratory-sensitive household, public transport access).
- AQI status card with editable AQI number and category computed from standard bands: 0-50 Good, 51-100 Satisfactory, 101-200 Moderate, 201-300 Poor, 301-400 Very Poor, 401-500 Severe. Label the number "Demo / manually entered AQI" and explain this is not a live feed. Show a clear winter-smog alert when AQI > 200, with practical precaution text. Do not provide medical diagnosis.
- "Your plan for today" personalized timeline with morning, commute/daytime, evening, night suggestions, driven by selected lifestyle and AQI. Include outdoor activity timing, mask guidance (well-fitting N95/KN95 in high pollution), avoid high-traffic roads, reduce strenuous outdoor exercise when AQI is poor, choose shared/public transport/walking/cycling only when air quality and route are appropriate. Never recommend cycling/walking outdoors during severe AQI.
- "Cleaner air at home" 3-4 actionable low-cost indoor tips: keep windows closed during peak pollution, ventilate when outdoor AQI is lower, wet mop/damp dust, avoid incense/candles/smoking, kitchen exhaust while cooking, HEPA purifier if affordable. Explain tradeoffs and don't promise a specific indoor AQI improvement.
- "Make a greener switch" 3 sustainable alternatives relevant to lifestyle: bus/metro/carpool instead of solo car, combine errands, energy saving, avoid idling, reusable/local choices. For each show a concise "Why it matters" explanation.
- "Your impact" section compares selected choices against a simple baseline and displays transparent illustrative estimates (e.g. kg CO2e avoided per week for replacing a solo car commute with public transport). Clearly state estimates are approximate illustrative calculations, not measured local pollution reductions. Do not imply an individual's CO2 savings directly equal a measurable AQI improvement. Use transparent assumptions in a small expandable "How we estimate" section. Make at least one choice toggle interactive and update impact figures based on it.
- "Ask SaansSaathi" small conversational GenAI assistant section. Try Lovable's built-in AI capability if available, without requiring user-supplied API keys, to generate concise context-aware suggestions using the selected location, lifestyle, AQI and priorities. If built-in AI cannot be enabled without extra setup, implement a helpful deterministic context-aware assistant with a clear "AI-style demo assistant" label and prompt chips. Never fake an API call or claim a live model response. Include prompt chips such as "Plan a safer school commute", "Improve indoor air on a budget", "Suggest a low-emission workday". Keep it compact.
- Add a clear disclaimer: educational guidance, not medical advice; check official local AQI sources for current conditions and follow public-health guidance.

FUNCTIONALITY:
- All controls work: location, lifestyle, AQI, priorities, transport choice, prompt chips, assistant submit.
- Recompute AQI category, alert level, personalized routine, and illustrative impact when inputs change.
- Persist profile/settings in localStorage.
- Use accessible labels, keyboard-friendly controls, loading/empty states if needed, no broken links.
- Provide realistic sample content for Pune, but never fabricate live data, official alerts, or sensor values.
- No additional pages required. Build the complete functional interface, not just a static mockup.
Prioritize challenge alignment and a reliable demo over feature count.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://saans-saathi-smog-smart.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/43aaea63-176a-4764-9576-0fb288fabcf2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
