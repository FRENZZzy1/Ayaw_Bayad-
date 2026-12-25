# Ayaw Bayad? 🐶
 
**Status: 🚧 Ongoing / In Development**

Ayaw Bayad? is a web-based group debt tracking application designed for friends, classmates, and barkadas. It helps users keep track of borrowed money, confirm transactions, and monitor unpaid balances without relying on scattered chat messages or handwritten lists.

## Features

- **Account registration and login:** Create an account using email and password with Supabase Authentication and email confirmation when enabled.
- **Group management:** Create a barkada group, join using an invite code, and switch between groups.
- **Record debts:** Select a group member, enter the amount in Philippine pesos, and add an optional note.
- **Borrower confirmation:** Borrowers can confirm or reject a debt recorded by another member.
- **Debt dashboard:** View amounts to collect and confirmed debts to pay, with separate lists and totals.
- **Payment status:** Lenders can mark confirmed debts as paid after a confirmation prompt.
- **Transaction history:** Review paid and rejected records.
- **Interactive interface:** Filipino-inspired labels, animated dog illustrations, loading screens, and payment confirmation effects.

## How it works

1. Register and log in.
2. Create a barkada or join using an invite code.
3. Record a debt by selecting the borrower and entering the amount.
4. The borrower confirms or rejects the record.
5. Once settled, the lender marks the debt as paid. The record appears in history.

## Tech stack

- React 19 and JavaScript (JSX)
- Vite
- Supabase (Authentication, database and RPC functions)
- CSS and responsive layouts
- npm and Oxlint

## Local setup

1. Clone the repository and enter the project folder.
2. Install dependencies with `npm install`.
3. Configure your Supabase project and local environment variables as referenced in `src/supabase.js`. Do not commit credentials or secret keys.
4. Ensure the Supabase database has the required tables (`members`, `groups`, `group_members`, `debts`), access policies, and RPC functions `create_group` and `join_group`. These are required for the app to work; database setup scripts are not included in this repository.
5. Run `npm run dev` and open the local URL shown in the terminal.

## Available scripts

- `npm run dev` — start the development server.
- `npm run build` — build for production.
- `npm run preview` — preview the production build.
- `npm run lint` — run Oxlint.

## Project structure

- `src/App.jsx` — session and group navigation
- `src/Login.jsx` — authentication interface
- `src/Groups.jsx` — group creation and joining
- `src/Dashboard.jsx` — debt records, confirmations, and history
- `src/supabase.js` — Supabase client
- `src/Loader.jsx` and `src/theme.js` — loading and styling
- `src/assets/` — illustrations and visual assets

## Development status

This project is ongoing. Features and interface details may change as development continues.
