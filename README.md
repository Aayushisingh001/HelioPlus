# HelioPlus
An educational solar science laboratory with a claymorphism interface. Run using `python3 -m http.server 4173` and open localhost:4173. Deploy root to GitHub Pages. Offline caching requires an initial successful online visit; installation support varies by browser.

## Model
Irradiance = 1361 / distance(AU)^2 W/m². Ideal panel power = irradiance × area × efficiency fraction. Energy = power × hours / 1000 kWh. No atmospheric, orientation or temperature corrections. Kp scenarios are illustrative, not forecasts or measured data.

## References
- NASA Sun: https://science.nasa.gov/sun/
- NOAA space weather scales: https://www.swpc.noaa.gov/noaa-scales-explanation
- NASA Earth energy budget: https://earthobservatory.nasa.gov/features/EnergyBalance

## Tests
`npm install`, `npm test`, `npx playwright install chromium`, `npx playwright test`. CI workflow included. Enable CodeQL default setup in GitHub security settings. Journal stored locally in browser; no backend.
