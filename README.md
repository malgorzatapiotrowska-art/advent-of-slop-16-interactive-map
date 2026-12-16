# A Table in Europe

A one-star dining atlas for Day 16 of [Advent of AI Slop](https://advent-of-slop.quesma.com/day/16/). Explore six restaurants by city or map pin, zoom and pan the map, and browse the overview, sample dishes and chef profile. Each restaurant has a shareable URL fragment.

## Sources

The selection is editorial. The star status was checked against the latest applicable Michelin listings on 16 December 2026. Sample dishes include published examples and explicitly marked illustrations. Restaurant menus change.

| Restaurant | Michelin | Restaurant or menu |
| --- | --- | --- |
| Brat, London | [London star list](https://guide.michelin.com/en/article/michelin-guide-ceremony/every-michelin-star-restaurant-in-london-full-list), [review](https://guide.michelin.com/en/greater-london/london/restaurant/brat), [chef](https://guide.michelin.com/us/en/article/travel/tomos-parry-london-recommendations-mountain-brat) | [Brat](https://bratrestaurant.co.uk/), [sample menu](https://bratrestaurant.co.uk/menus/brat-food-menu.pdf) |
| RIJKS®, Amsterdam | [Netherlands star list](https://guide.michelin.com/nl/nl/article/michelin-guide-ceremony/de-volledige-lijst-van-de-sterren-in-de-michelin-gids-nederland-2026), [review](https://guide.michelin.com/en/noord-holland/amsterdam/restaurant/rijks-r) | [Rijksmuseum](https://www.rijksmuseum.nl/en/visit/practical-info/rijks-restaurant), [menu](https://www.rijksrestaurant.nl/en/menu/) |
| Alouette, Copenhagen | [Nordic star list](https://guide.michelin.com/dk/en/article/michelin-guide-ceremony/full-list-of-michelin-star-restaurants-in-the-nordic-countries), [review](https://guide.michelin.com/dk/en/capital-region/copenhagen/restaurant/alouette) | [Alouette](https://www.restaurantalouette.dk/home), [menu](https://www.restaurantalouette.dk/menu) |
| NUTA, Warsaw | [Poland star list](https://guide.michelin.com/pl/en/article/michelin-guide-ceremony/the-full-list-of-michelin-star-restaurants-in-poland), [review](https://guide.michelin.com/gb/en/masovia/warsaw/restaurant/nuta) | [NUTA](https://nuta.com.pl/en/) |
| Quirat, Barcelona | [Spain and Andorra 2027 star list](https://guide.michelin.com/us/en/article/news-and-views/all-michelin-starred-restaurants-spain-andorra-2027) | [Quirat](https://quiratrestaurant.com/en/), [menu](https://quiratrestaurant.com/en/gastronomia/), [chef](https://quiratrestaurant.com/en/equipo/) |
| SÁLA de João Sá, Lisbon | [Portugal star list](https://guide.michelin.com/pt/pt_PT/article/michelin-guide-ceremony/todos-os-restaurantes-com-estrelas-michelin-em-portugal-2026), [review](https://guide.michelin.com/gb/en/lisboa-region/lisboa/restaurant/sala1154759), [Lisbon feature](https://guide.michelin.com/pt/pt_PT/article/dining-out/todas-estrelas-michelin-lisboa) | [SÁLA menu](https://restaurantesala.pt/en/menu/) |

- Country boundaries are from [Natural Earth’s public-domain 1:50m data](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/).
- The editorial photographs depict food from outside the atlas selection. Photography by [Nihar Reddy Jangam](https://unsplash.com/photos/GQoYAl2R7_E), [Paolo Bici](https://unsplash.com/photos/orcFq_bhzQA) and [Sophie Lee-Tin-Yien](https://unsplash.com/photos/e1yQbGc0RnQ), used under the [Unsplash License](https://unsplash.com/license).
- Typefaces are [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) and [DM Sans](https://fonts.google.com/specimen/DM+Sans).

## How it was made

Built in Codex with GPT-6, using the Advent of AI Slop template, TypeScript, Vite and Canvas. The session did not expose a verified token total.

Run `pnpm install`, then `pnpm dev` for local development or `pnpm build` for the production bundle. GitHub Actions publishes `main` to Pages.
