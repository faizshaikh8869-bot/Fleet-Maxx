# Fleet Maxx (FleetIndia)

React Native + Expo + TypeScript fleet-tracking app: live GPS, maps, fuel-sensor and geofence monitoring. Built from the Quiet Ledger design system (`referance/FleetIndia-QuietLedger-full`) and the HTML layouts in `referance/mobile_html`. All design tokens live in `src/theme`; screens compose the reusable components in `src/components`. Data is currently mock (`src/services/api.ts`, `src/data/vehicles.ts`) — no backend wired yet.

## Prerequisites

- Node.js 20+ and npm
- Expo Go app on a physical phone (Android/iOS), **or** an emulator (step 3)

## Setup

```bash
npm install
npx expo install --fix   # aligns native deps with the installed Expo SDK
```

Geist fonts are bundled in `assets/fonts/` and registered in `App.tsx` (one family per weight, splash held until loaded):

- `GeistSans-Light.ttf`, `GeistSans-Regular.ttf`, `GeistSans-Medium.ttf`, `GeistSans-SemiBold.ttf`
- `GeistMono-Regular.ttf`, `GeistMono-Medium.ttf`

If you replace them, keep these exact file names (registration keys in `App.tsx` / `src/theme/typography.ts` must match).

## Run on a physical device (Expo Go)

1. Connect phone and computer to the **same Wi-Fi** (or use a tunnel: `npx expo start --tunnel`).
2. Start the dev server:

   ```bash
   npm start
   ```

3. Scan the QR code in the terminal with Expo Go (Android: in-app scanner; iOS: Camera app).
4. Reload after changes with `r` in the terminal (or shake the device → Reload).

On Windows, allow Node through the firewall prompt the first time Metro binds — otherwise the phone cannot connect.

## Run on an emulator

Android (Android Studio AVD):

```bash
npm run android   # opens the app in a running emulator / connected device
```

iOS (macOS + Xcode simulator only):

```bash
npx expo start --ios
```

Emulator not detected? Start the emulator first (Android Studio → Device Manager → Play), then re-run. If Metro is already running, press `a` (Android) or `i` (iOS) in its terminal.

## Scripts

```bash
npm run typecheck   # tsc --noEmit (strict)
npm run lint        # eslint-config-expo
npm start           # Metro dev server with QR code
```

Run typecheck + lint after every change.

## Common errors

- **“Unable to resolve module” / stale bundle after adding or replacing font files** — Metro caches the asset list. Stop the server, run `npx expo start --clear`, then reload.
- **“Expo Go / SDK version mismatch”** — your Expo Go app is older than the project SDK (58). Update Expo Go from the store, or run `npx expo install --fix` and `npm install` again. Native dependencies must be installed with `npx expo install <pkg>`, never bare `npm install`, so versions stay SDK-compatible.
- **QR code scans but the app never loads / times out** — phone and PC are on different networks/VPNs, or Windows Firewall blocked Node. Use the same Wi-Fi, allow Node through the firewall, or start with `npx expo start --tunnel`.
- **Port 8081 already in use** — another Metro instance is running. Stop it (`Ctrl+C` in that terminal) or start on another port: `npx expo start --port 8082` (update the QR/URL accordingly).
- **“Couldn't find a development build / CNG” noise on `expo start`** — this project runs in Expo Go for development; no dev build is required. For a production build use EAS (`npx eas build`) — not set up in this repo yet.
- **Emulator opens the store instead of the app** — Expo Go is not installed in the emulator. Install it, or use a development build. On Android emulators without Play services, Expo Go from the Play Store may be unavailable — use a physical device.
- **Text renders in the system font instead of Geist** — a font file in `assets/fonts/` is missing/renamed, or Metro cache is stale. Restore the exact file names listed above and restart with `npx expo start --clear`.
- **Sign-out appears to “go back” into the app** — it should not: Sign Out clears the auth context and unmounts Main, so Android Back on the Auth screen exits the app. If you see Main again, you are on an old bundle — reload (`r`) after pulling latest code.
