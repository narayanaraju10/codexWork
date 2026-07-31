# CodexWork

A responsive static site that reads the Top 25 Strong Buy Portfolio from Google Sheets each time the page loads.

## Run locally

Open `index.html` in a browser. No build tools or dependencies are required.

## Live Google Sheets data

The site reads the worksheet identified by GID `602003085` in the `yahooFinance` spreadsheet. In Google Sheets, set **Share → General access → Anyone with the link → Viewer**. The site only reads the output columns created by the Python script; it never uses or exposes your service-account credentials.

For real company logos, add an optional **Logo URL** column to `Top25StrongBuyPortfolio`, containing a public image URL for each company. Without it, the dashboard automatically displays a branded ticker initial instead.

## Publish with GitHub Pages

1. Upload these files to the `main` branch of `narayanaraju10/codexWork`.
2. In GitHub, open **Settings → Pages**.
3. Set the source to **Deploy from a branch**, then select `main` and `/(root)`.
