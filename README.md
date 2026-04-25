# Solar System Atlas

Static solar system atlas for browsing planets, Pluto, and all currently listed planetary moons from official public sources.

This first pass uses official JPL and USGS tables for the data bundle, then generates procedural sphere artwork so every body has an immediate visual even when no official portrait or basemap has been wired in yet.
It also includes a dependency-free interactive 3D orbital scene in the browser for solar-system and per-system viewing, plus a curated known-star-systems section with exoplanet rosters for selected nearby systems.

This folder is the GitHub-ready copy intended for upload and publishing.

## Open the atlas

Open `index.html` in a browser. The app loads a local JavaScript bundle, so it does not need a dev server just to browse.

## Current scope

- 9 primary worlds: the 8 planets plus Pluto
- all currently listed planetary moons in the JPL discovery roster, plus Earth's Moon
- physical parameters for the primary worlds
- JPL moon physical parameters where published
- USGS / IAU naming descriptions where available
- procedural visuals for universal coverage across every body
- interactive 3D space view with draggable camera, zoom, and body selection
- known star systems section with curated planet lists for systems such as Alpha Centauri, Barnard's Star, Epsilon Eridani, Epsilon Indi, Tau Ceti, and TRAPPIST-1

## Rebuild the data bundle

Refresh the raw source cache:

```bash
curl -Lsf -o solar-system-atlas/data/raw/jpl-planet-physical-parameters.html https://ssd.jpl.nasa.gov/planets/phys_par.html
curl -Lsf -o solar-system-atlas/data/raw/jpl-satellite-physical-parameters.html https://ssd.jpl.nasa.gov/sats/phys_par/
curl -Lsf -o solar-system-atlas/data/raw/jpl-satellite-discovery.html https://ssd.jpl.nasa.gov/sats/discovery.html
curl -Lsf -o solar-system-atlas/data/raw/usgs-planet-and-satellite-names.html https://planetarynames.wr.usgs.gov/Page/Planets
```

Then run:

```bash
python3 solar-system-atlas/scripts/build_solar_system_data.py
```

The generator writes:

- `data/solar-system-atlas.js`

## Public datasets available for future backfills

- JPL Solar System Dynamics planets physical parameters
- JPL Solar System Dynamics planetary satellite discovery roster
- JPL Solar System Dynamics planetary satellite physical parameters
- USGS / IAU Gazetteer naming tables
- NASA Solar System Treks basemaps
- USGS Astrogeology map products
- NASA PDS Imaging Node imagery products
- JPL Photojournal public imagery

## First-pass caveats

- JPL's satellite physical-parameter page only covers a measured subset of moons, so many small moons are discovery-only in this build.
- Moon counts can differ across official NASA pages depending on update date and whether Earth is included. This atlas freezes to the local raw snapshot date shown in the UI.
- The current UI is structured so official portraits, texture downloads, and map layers can be added later without changing the data model.
