# TerraRacer – India Drive Experience

A mobile-friendly Three.js driving prototype packaged for Vite + Capacitor.

## Included in this package
- Sports bike and racing car selection
- City road and expressway modes
- Region selector: India City, Jammu & Kashmir (snowy Himalayan scenery and stylized icefall), and Uttarakhand (Himalayan mountain scenery and pine forest)
- Touch steering, accelerator, brake, walk mode, restart, and optional device GPS permission
- GitHub Actions Android build workflow

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` for browser preview or `npm run build` for production web assets.
4. For Android, follow the GitHub Actions workflow in `.github/workflows/android.yml`.

## Important
This is a playable starter prototype, not a finished open-world game. The mountain scenery and icefall are procedural 3D game graphics, not a geographically exact map or photorealistic simulation. GPS is optional and only reads device location after the player taps the location button and grants permission. An APK has not been built or tested as part of this ZIP.
