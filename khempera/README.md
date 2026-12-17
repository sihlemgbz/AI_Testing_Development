# Khempera

A standalone South African outdoor-gear marketplace MVP for demos and user testing.

## Regional scope

The MVP is restricted to South Africa: all displayed products and suppliers are presented as South African demo entries and prices are shown in ZAR. It does not currently support other countries or regions.

## MVP features

- Search a curated outdoor-equipment catalogue
- Filter by shelter, packs, sleep, and cooking
- Add up to three products to a quick comparison
- Ask a rule-based gear assistant for demo recommendations
- Responsive desktop and mobile layouts
- All catalogue and supplier data is local South African demo data
- Checkers Camping & Outdoor is configured as an external store source (live inventory is not fetched)

## Demo limitations

The MVP does not fetch live supplier inventory or prices. Its catalogue and product offers are representative South African demo data stored in `app.js`, and the gear assistant uses local demonstration logic. Live search, supplier feeds, authentication, and AI recommendations require backend integrations.

Open `index.html` directly, or serve the folder locally:

```bash
cd /workspaces/AI_Testing_Development
python3 -m http.server 8000
```

Then visit `http://localhost:8000/khempera/`.

## Possible next MVP integrations

- Supplier and retailer product feeds
- Live price and availability checks
- Historical price tracking
- Saved comparisons and shopping lists
- Location and delivery-cost filtering
- South African province/address and delivery-cost filtering
- Authenticated accounts
- A production AI assistant with source-grounded recommendations
