# AutoEngine Walkthrough

AutoEngine is a Next.js 15 application that presents a digital automobile showroom and transaction flow. The app is structured around a small set of reusable services, shared data models, and client-side views that are stitched together by a single app-wide provider.

## High-Level Architecture

The project follows a layered structure:

1. Presentation layer: pages in `src/app` and feature views in `src/views`.
2. Shared UI layer: layout and reusable components in `src/components`.
3. Business logic layer: services in `src/services`.
4. Validation and utilities: helpers in `src/lib`.
5. Data layer: seeded data and type definitions in `src/data` and `src/types`.

The app uses the Next.js App Router, so routes are file-based and rendered through React Server Components by default, with client components used where interactivity is needed.

## App Shell

The root layout lives in [src/app/layout.tsx](src/app/layout.tsx). It defines:

- Global metadata for the site title and description.
- Shared fonts loaded from Google Fonts.
- The `AppProvider`, which wraps the app with toast and shared state context.
- The persistent `Header` and `Footer`.
- A shared `<main>` container where page content is rendered.

This means every page inherits the same shell and global UI behavior.

## Shared State

The application-level state is managed in [src/components/providers/AppProvider.tsx](src/components/providers/AppProvider.tsx).

It currently tracks:

- Saved vehicles.
- Saved vehicle IDs for fast lookup.
- A checkout configuration flag.
- Toast notifications for save and remove actions.

This provider is intentionally lightweight. It keeps only UI/session state that must be shared across multiple views, while the actual vehicle and transaction data still comes from the service layer and API routes.

## Views And Pages

The pages under `src/app` mostly act as route entry points and forward to feature views in `src/views`.

Common examples:

- [src/app/page.tsx](src/app/page.tsx) renders the explore experience.
- [src/app/about/page.tsx](src/app/about/page.tsx) renders the company/about page.
- [src/app/inventory/page.tsx](src/app/inventory/page.tsx) renders the inventory page.
- [src/app/sell/page.tsx](src/app/sell/page.tsx) renders the sell/valuation flow.
- [src/app/checkout/page.tsx](src/app/checkout/page.tsx) renders checkout.
- [src/app/vehicles/[id]/page.tsx](src/app/vehicles/[id]/page.tsx) renders the vehicle detail page.

The main feature views are in `src/views` and hold the actual interaction logic and layout for each experience.

### Explore Flow

[src/views/ExploreView.tsx](src/views/ExploreView.tsx) is the storefront entry point.

It:

- Fetches vehicles from the API.
- Supports search, category selection, and max price filtering.
- Debounces search input before refetching.
- Lets the user save vehicles through the shared app context.
- Uses the seeded categories from `src/data/seed.ts`.

### Details Flow

[src/views/DetailsView.tsx](src/views/DetailsView.tsx) handles the individual vehicle detail experience.

It combines:

- Vehicle display and image gallery.
- Reservation submission.
- Test-drive submission.
- In-page success states and receipt-style UI.

This view is one of the main examples of how the app blends local client state with server-backed API requests.

### Sell, Checkout, And About

The sell flow, checkout flow, and about page are also feature views. They are built in the same style: the route file loads the view, and the view handles the user experience and local interaction logic.

## API Layer

The app uses Next.js route handlers under `src/app/api` as its backend interface.

Important routes include:

- [src/app/api/vehicles/route.ts](src/app/api/vehicles/route.ts) for filtered vehicle listing.
- `reservations`, `test-drives`, `valuations`, and `newsletter` routes for the transaction and lead-capture flows.
- [src/app/api/vehicles/[id]/route.ts](src/app/api/vehicles/[id]/route.ts) for a single vehicle lookup.

The API layer validates incoming payloads with Zod schemas from `src/lib/validators.ts`, calls the relevant service, and returns a normalized response shape.

## Service Layer

The service modules in `src/services` hold the domain logic for each operation.

Examples:

- `vehicle.service.ts` filters and returns vehicle data.
- `reservation.service.ts` creates reservation receipts.
- `test-drive.service.ts` generates test-drive confirmations.
- `valuation.service.ts` produces valuation results.
- `newsletter.service.ts` handles newsletter subscriptions.

This keeps the route handlers thin and makes the business logic easier to reuse and test.

## Data And Types

The repository uses static seed data in [src/data/seed.ts](src/data/seed.ts) instead of a database.

That file contains:

- Vehicle inventory.
- Categories.
- Success stories.
- Team members.
- Office locations.

The matching type definitions live under `src/types`, which keeps the data model consistent across services, views, and API responses.

## Utilities And Validation

The `src/lib` folder contains the cross-cutting helpers:

- `api-client.ts` wraps client-side fetch calls.
- `validators.ts` defines Zod schemas and error formatting.
- `utils.ts` contains shared helper functions such as ID and date helpers.

These utilities reduce duplication and keep input validation consistent across the app.

## Styling And UI Language

Global styling is defined in [src/app/globals.css](src/app/globals.css).

The UI leans into a premium showroom aesthetic:

- Large imagery and cinematic hero sections.
- Serif and sans-serif font pairing.
- High-contrast cards and full-width sections.
- Motion-driven transitions for a polished feel.

The layout components and views are responsible for most of the visual composition, while the global CSS defines the baseline theme and design tokens.

## Request Flow Example


1. The user opens the home page.
2. `src/app/page.tsx` renders `ExploreView`.
3. `ExploreView` issues a request through `apiGet`.
4. The request hits [src/app/api/vehicles/route.ts](src/app/api/vehicles/route.ts).
5. The route validates the filters and calls `VehicleService`.
6. The service returns filtered vehicles from `VEHICLES_DATA`.
7. The view renders the results and allows saving vehicles through `AppProvider`.

That pattern repeats across the reservation, test-drive, valuation, and newsletter features.

## Project Scripts

The main scripts in `package.json` are:

- `npm run dev` for local development.
- `npm run build` for production builds.
- `npm run start` for serving the production build.
- `npm run lint` for linting.
- `npm run type-check` for TypeScript checks.

## Notes

- This project currently uses static in-memory data rather than a database.
- Most interactive flows are implemented on the client side and talk to local API routes.
- The architecture is intentionally simple: route files delegate to services, and views handle presentation and user interaction.