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
