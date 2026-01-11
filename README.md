# Lab 9 - React.js: Connecting to REST API (axios)

## How to run
1) Install deps:
   npm install

2) Start:
   npm start

## Backend configuration
By default the app requests products from:
- Base URL: http://127.0.0.1:5000
- Path: /api/products

You can change these with environment variables:
- REACT_APP_API_BASE_URL
- REACT_APP_PRODUCTS_PATH

Example (Windows PowerShell):
$env:REACT_APP_API_BASE_URL="http://127.0.0.1:5000"
$env:REACT_APP_PRODUCTS_PATH="/api/products"
npm start

## API requirements (GET)
- GET {PRODUCTS_PATH}
  Query params supported (optional):
  - category
  - minPrice
  - maxPrice
  - sort (price_asc, price_desc, name_asc, name_desc)

Text search field stays client-side per lab hint.
A loader spinner is displayed while GET response is pending.
