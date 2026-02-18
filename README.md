# Unsplash Image Browser

> **Portfolio project** — a practical demonstration of how external API integration and infinite scroll can work together in a modern React application.

This React + Vite application fetches images from the [Unsplash API](https://unsplash.com/developers) and displays them in a configurable multi-column grid with seamless infinite-scroll pagination. It showcases patterns commonly needed in front-ends: third-party REST API consumption, request cancellation, paginated data loading, responsive CSS-in-JS layouts, and an `IntersectionObserver`-driven infinite scroll — all wired together in a clean, typed codebase.

![Unsplash Image Browser Screenshot](print/print.png)


## Tech Stack

- **React 18** — UI library
- **TypeScript** — static type safety
- **Vite** — dev server & bundler
- **styled-components** — CSS-in-JS styling

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Get an Unsplash API key** — sign up for a free developer account at
   [unsplash.com/developers](https://unsplash.com/developers), create a new
   application, and copy the **Access Key**.

3. **Create a `.env` file** in the project root:

   ```
   VITE_UNSPLASH_ACCESS_KEY=your_access_key_here
   ```

4. **Start the dev server:**

   ```bash
   npm run dev
   ```

## Features

- **Keyword search** — type a query and press Enter to search Unsplash.
- **Infinite scroll** — new pages load automatically as you scroll down,
  powered by `IntersectionObserver`.
- **Configurable grid** — adjust columns, max width, padding, page size, and
  more from a single config file (see [Grid Configuration](#grid-configuration)).
- **Hover overlay** — hovering a photo reveals photographer attribution with
  a link back to their Unsplash profile (required by the Unsplash API guidelines).
- **Responsive layout** — columns resize fluidly and wrap on narrow viewports.

## Grid Configuration

All grid behaviour is controlled in
`src/components/PhotoGrid/PhotoGrid.config.ts`:

| Constant              | Default | Description                                                                 |
| --------------------- | ------- | --------------------------------------------------------------------------- |
| `COLUMNS`             | `5`     | Number of grid columns (4–7). TypeScript enforces the valid range.          |
| `MAX_GRID_WIDTH`      | `1200`  | Maximum pixel width of the grid container.                                  |
| `PHOTOS_PER_PAGE`     | `20`    | Photos fetched per API request (Unsplash max: 30).                          |
| `DEFAULT_PADDING`     | `5`     | Padding (px) around each grid item.                                         |
| `IMAGE_BORDER_RADIUS` | `5`     | Border-radius (px) on thumbnails and hover overlays.                        |
| `IS_TITLE_VISIBLE`    | `false` | Show a truncated title under each photo.                                    |
| `MAX_TITLE_SIZE`      | `20`    | Max characters before truncation (only applies when titles are visible).    |

## How It Works

### API Requests

The app calls the [Unsplash Search Photos](https://unsplash.com/documentation#search-photos) endpoint:

```
GET https://api.unsplash.com/search/photos
  ?query=<search term>
  &page=<page number>
  &per_page=<PHOTOS_PER_PAGE>
Authorization: Client-ID <VITE_UNSPLASH_ACCESS_KEY>
```

- The `usePhotoSearch` hook manages request state, pagination, and
  cancellation (via `AbortController`).
- When the search query changes, results are reset and page 1 is fetched.
- Each new page's results are appended to the existing photo list.

### Infinite Scroll

An `IntersectionObserver` watches the last photo of the shortest column.
When it enters the viewport the next page is requested, creating a seamless
scrolling experience without a "Load more" button.

### Photo Grid Layout

Photos are split into equal-size chunks — one per column — and rendered in
side-by-side flex columns. Images scale to fill their column width while
preserving their natural aspect ratio (`width: 100%; height: auto`).


