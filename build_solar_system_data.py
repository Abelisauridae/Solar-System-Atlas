#!/usr/bin/env python3
"""Build a local JS bundle for the solar system atlas."""

from __future__ import annotations

import argparse
import html
import json
import re
from datetime import date
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
RAW_DIR = ROOT / "data" / "raw"
OUTPUT_PATH = ROOT / "data" / "solar-system-atlas.js"

RAW_FILES = {
    "planet_physics": RAW_DIR / "jpl-planet-physical-parameters.html",
    "satellite_physics": RAW_DIR / "jpl-satellite-physical-parameters.html",
    "satellite_discovery": RAW_DIR / "jpl-satellite-discovery.html",
    "usgs_names": RAW_DIR / "usgs-planet-and-satellite-names.html",
}

PRIMARY_ORDER = [
    "Mercury",
    "Venus",
    "Earth",
    "Mars",
    "Jupiter",
    "Saturn",
    "Uranus",
    "Neptune",
    "Pluto",
]

PRIMARY_META = {
    "Mercury": {
        "kind": "planet",
        "class_label": "terrestrial planet",
        "zone": "inner",
        "rings": False,
        "tagline": "Airless, cratered, and compact.",
    },
    "Venus": {
        "kind": "planet",
        "class_label": "terrestrial planet",
        "zone": "inner",
        "rings": False,
        "tagline": "Shrouded by dense clouds and extreme heat.",
    },
    "Earth": {
        "kind": "planet",
        "class_label": "terrestrial planet",
        "zone": "inner",
        "rings": False,
        "tagline": "Ocean world with one large natural satellite.",
    },
    "Mars": {
        "kind": "planet",
        "class_label": "terrestrial planet",
        "zone": "inner",
        "rings": False,
        "tagline": "Rust-colored desert world with two small moons.",
    },
    "Jupiter": {
        "kind": "planet",
        "class_label": "gas giant",
        "zone": "outer",
        "rings": True,
        "tagline": "The largest planet, with a huge moon system.",
    },
    "Saturn": {
        "kind": "planet",
        "class_label": "gas giant",
        "zone": "outer",
        "rings": True,
        "tagline": "Ring world with the richest known moon family.",
    },
    "Uranus": {
        "kind": "planet",
        "class_label": "ice giant",
        "zone": "outer",
        "rings": True,
        "tagline": "An ice giant tipped dramatically on its side.",
    },
    "Neptune": {
        "kind": "planet",
        "class_label": "ice giant",
        "zone": "outer",
        "rings": True,
        "tagline": "Windy blue giant at the edge of the major planets.",
    },
    "Pluto": {
        "kind": "dwarf planet",
        "class_label": "dwarf planet",
        "zone": "outer",
        "rings": False,
        "tagline": "Distant dwarf planet with a compact five-moon system.",
    },
}

USGS_SECTION_CONTEXT = {
    "Mercury": "Mercury",
    "Venus": "Venus",
    "Earth System": "Earth",
    "Martian System": "Mars",
    "Jovian System": "Jupiter",
    "Saturnian System": "Saturn",
    "Uranian System": "Uranus",
    "Neptunian System": "Neptune",
    "Pluto": "Pluto",
}

PUBLIC_DATASETS = [
    {
        "title": "JPL Planetary Physical Parameters",
        "agency": "NASA JPL Solar System Dynamics",
        "url": "https://ssd.jpl.nasa.gov/planets/phys_par.html",
        "role": "Planet radii, masses, densities, orbital periods, albedos, gravity, and escape velocities.",
    },
    {
        "title": "JPL Planetary Satellite Physical Parameters",
        "agency": "NASA JPL Solar System Dynamics",
        "url": "https://ssd.jpl.nasa.gov/sats/phys_par/",
        "role": "Measured GM, radius, and density for moons with published physical parameter rows.",
    },
    {
        "title": "JPL Planetary Satellite Discovery Circumstances",
        "agency": "NASA JPL Solar System Dynamics",
        "url": "https://ssd.jpl.nasa.gov/sats/discovery.html",
        "role": "Current moon roster by primary world, including provisional designations and discovery credits.",
    },
    {
        "title": "USGS / IAU Planet and Satellite Names and Discoverers",
        "agency": "USGS Astrogeology / IAU WGPSN",
        "url": "https://planetarynames.wr.usgs.gov/Page/Planets",
        "role": "Official naming descriptions, discoverers, and discovery locations for planets and many named moons.",
    },
    {
        "title": "NASA Solar System Treks",
        "agency": "NASA",
        "url": "https://trek.nasa.gov/",
        "role": "Downloadable and streamable basemaps for major planets and moons with strong mapping coverage.",
    },
    {
        "title": "USGS Astrogeology Data",
        "agency": "USGS Astrogeology",
        "url": "https://www.usgs.gov/centers/astrogeology-science-center/data",
        "role": "Planetary rasters, geologic maps, and map products for bodies with mapped surfaces.",
    },
    {
        "title": "NASA / JPL PDS Imaging Node",
        "agency": "NASA PDS",
        "url": "https://pds-imaging.jpl.nasa.gov/",
        "role": "Mission imagery and cartographic products suitable for image backfills.",
    },
    {
        "title": "JPL Photojournal",
        "agency": "NASA JPL",
        "url": "https://photojournal.jpl.nasa.gov/",
        "role": "Official public-facing image search for planets, moons, spacecraft, and mapped targets.",
    },
]


def slugify(value: str) -> str:
    cleaned = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return cleaned or "body"


def read_required_text(path: Path) -> str:
    if not path.exists():
        raise SystemExit(
            f"Missing required raw file: {path}. Refresh the raw cache first."
        )
    return path.read_text(encoding="utf-8")


def clean_fragment(fragment: str) -> str:
    fragment = re.sub(r"<br\s*/?>", "\n", fragment, flags=re.IGNORECASE)
    fragment = re.sub(r"</p\s*>", "\n", fragment, flags=re.IGNORECASE)
    fragment = re.sub(r"<li[^>]*>", "\n- ", fragment, flags=re.IGNORECASE)
    text = re.sub(r"<[^>]+>", "", fragment)
    text = html.unescape(text).replace("\xa0", " ")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\s*\n\s*", "\n", text)
    text = re.sub(r"\n{2,}", "\n", text)
    return text.strip()


def parse_float(value: str) -> float | None:
    if not value:
        return None
    cleaned = value.replace(",", "").replace("−", "-")
    match = re.search(r"-?\d+(?:\.\d+)?", cleaned)
    if not match:
        return None
    return float(match.group(0))


def parse_int(value: str) -> int | None:
    numeric = parse_float(value)
    if numeric is None:
        return None
    return int(numeric)


def format_number(value: float | None, decimals: int = 1) -> str | None:
    if value is None:
        return None
    return f"{value:,.{decimals}f}"


def find_table(html_text: str, pattern: str) -> str:
    match = re.search(pattern, html_text, flags=re.IGNORECASE | re.DOTALL)
    if not match:
        raise SystemExit(f"Could not find expected table with pattern: {pattern}")
    return match.group(1)


def iter_rows(table_html: str) -> list[tuple[str, list[str]]]:
    rows: list[tuple[str, list[str]]] = []
    for match in re.finditer(
        r"<tr([^>]*)>(.*?)</tr>", table_html, flags=re.IGNORECASE | re.DOTALL
    ):
        attrs = match.group(1)
        inner_html = match.group(2)
        cells = [
            clean_fragment(cell.group(1))
            for cell in re.finditer(
                r"<(?:td|th)\b[^>]*>(.*?)</(?:td|th)>",
                inner_html,
                flags=re.IGNORECASE | re.DOTALL,
            )
        ]
        rows.append((attrs, cells))
    return rows


def normalize_primary_name(raw_name: str) -> str:
    cleaned = re.sub(r"\s+", " ", raw_name).strip()
    cleaned = re.sub(r"^Dwarf Planet ", "", cleaned)
    return cleaned


def normalize_usgs_body_name(label: str) -> str:
    cleaned = re.sub(r"\s+", " ", label).strip()
    cleaned = re.sub(r"^\(\d+\)\s*", "", cleaned)
    if cleaned.endswith("(unnamed)"):
        return cleaned
    match = re.search(r"\(([^()]+)\)\s*$", cleaned)
    if match:
        return match.group(1).strip()
    if cleaned.startswith("Earth I "):
        return "Moon"
    return cleaned


def infer_usgs_context(section_heading: str) -> str | None:
    cleaned = re.sub(r"\s+", " ", section_heading).strip()
    return USGS_SECTION_CONTEXT.get(cleaned)


def parse_planet_physics(html_text: str) -> dict[str, dict[str, float | str | None]]:
    tables = re.findall(
        r'<table class="planet-phys-par(?:[^"]*)?"[^>]*>(.*?)</table>',
        html_text,
        flags=re.IGNORECASE | re.DOTALL,
    )
    records: dict[str, dict[str, float | str | None]] = {}
    for table_html in tables:
        for _, cells in iter_rows(table_html):
            if len(cells) < 11:
                continue
            name = cells[0]
            if name not in PRIMARY_META:
                continue
            records[name] = {
                "equatorial_radius_km": parse_float(cells[1]),
                "mean_radius_km": parse_float(cells[2]),
                "mass_10e24_kg": parse_float(cells[3]),
                "bulk_density_g_cm3": parse_float(cells[4]),
                "rotation_period_days": parse_float(cells[5]),
                "orbital_period_years": parse_float(cells[6]),
                "visual_magnitude": parse_float(cells[7]),
                "geometric_albedo": parse_float(cells[8]),
                "gravity_m_s2": parse_float(cells[9]),
                "escape_velocity_km_s": parse_float(cells[10]),
            }
    return records


def parse_satellite_discovery(
    html_text: str,
) -> tuple[dict[tuple[str, str], dict[str, object]], dict[str, int]]:
    table_html = find_table(
        html_text, r'<table class="sat-discovery[^"]*"[^>]*>(.*?)</table>'
    )
    records: dict[tuple[str, str], dict[str, object]] = {}
    system_counts: dict[str, int] = {}
    current_primary: str | None = None

    for attrs, cells in iter_rows(table_html):
        if "sat-discovery-planet" in attrs:
            heading = cells[0] if cells else ""
            match = re.search(
                r"Satellites of\s+(?:Dwarf Planet\s+)?(.+?):\s*(\d+)", heading
            )
            if match:
                current_primary = normalize_primary_name(match.group(1))
                system_counts[current_primary] = int(match.group(2))
            continue
        if not current_primary or len(cells) < 6 or cells[0] == "IAU number":
            continue
        iau_name = cells[1]
        provisional = cells[2]
        display_name = iau_name or provisional or f"Unnamed {current_primary} moon"
        key = (current_primary, display_name)
        records[key] = {
            "iau_number": cells[0] or None,
            "name": display_name,
            "iau_name": iau_name or None,
            "provisional_designation": provisional or None,
            "discovery_year": parse_int(cells[3]),
            "discoverer": cells[4] or None,
            "references": cells[5] or None,
            "is_named": bool(iau_name),
        }
    return records, system_counts


def parse_satellite_physics(html_text: str) -> dict[tuple[str, str], dict[str, object]]:
    table_html = find_table(
        html_text, r'<table id="sat_phys_par"[^>]*>(.*?)</table>'
    )
    records: dict[tuple[str, str], dict[str, object]] = {}

    for _, cells in iter_rows(table_html):
        if len(cells) < 6 or cells[0] == "Planet":
            continue
        primary = normalize_primary_name(cells[0])
        name = cells[1]
        key = (primary, name)
        records[key] = {
            "code": parse_int(cells[2]),
            "gm_km3_s2": parse_float(cells[3]),
            "radius_km": parse_float(cells[4]),
            "density_g_cm3": parse_float(cells[5]),
        }
    return records


def parse_usgs_names(html_text: str) -> dict[tuple[str, str], dict[str, str | None]]:
    records: dict[tuple[str, str], dict[str, str | None]] = {}
    for section_match in re.finditer(
        r"<h3>\s*(.*?)</h3>(.*?)(?=<h3>|</main>)",
        html_text,
        flags=re.IGNORECASE | re.DOTALL,
    ):
        section_heading = clean_fragment(section_match.group(1))
        context = infer_usgs_context(section_heading)
        if not context:
            continue
        section_html = section_match.group(2)
        table_match = re.search(
            r'<table class="planets_table[^"]*"[^>]*>(.*?)</table>',
            section_html,
            flags=re.IGNORECASE | re.DOTALL,
        )
        if not table_match:
            continue
        for _, cells in iter_rows(table_match.group(1)):
            if len(cells) < 5 or cells[0] == "Body":
                continue
            label = cells[0]
            body_name = normalize_usgs_body_name(label)
            records[(context, body_name)] = {
                "label": label,
                "description": cells[1] or None,
                "discovery_date": cells[2] or None,
                "discovery_location": cells[3] or None,
                "discoverer": cells[4] or None,
            }
    return records


def body_sort_order(primary: str, code: int | None, discovery_year: int | None, name: str) -> int:
    primary_index = PRIMARY_ORDER.index(primary) if primary in PRIMARY_ORDER else 99
    if code is not None:
        return primary_index * 1000 + code
    if discovery_year is not None:
        return primary_index * 1000 + 700 + discovery_year
    return primary_index * 1000 + 999


def build_primary_summary(record: dict[str, object]) -> str:
    sentences = [
        f"{record['name']} is a {record['class_label']} in the {record['zone']} solar system."
    ]
    radius_text = format_number(record.get("mean_radius_km"), 1)
    if radius_text:
        sentences.append(f"JPL lists a mean radius of {radius_text} km.")
    moon_count = record.get("moon_count")
    if moon_count == 0:
        sentences.append("No natural moons are listed for it in this build.")
    elif moon_count == 1:
        sentences.append("It has one known moon in this build.")
    elif isinstance(moon_count, int):
        sentences.append(f"It has {moon_count} known moons in this build.")
    description = record.get("description")
    if description:
        sentences.append(str(description))
    return " ".join(sentences)


def build_moon_summary(record: dict[str, object]) -> str:
    name = record["name"]
    primary = record["primary"]
    sentences = [f"{name} is cataloged here as a moon of {primary}."]
    if record.get("discovery_year"):
        sentences.append(f"It was discovered in {record['discovery_year']}.")
    if record.get("radius_km") is not None:
        radius_text = format_number(record.get("radius_km"), 1)
        sentences.append(f"JPL lists a mean radius of {radius_text} km.")
    else:
        sentences.append(
            "This first pass currently includes discovery metadata but no JPL physical-parameter row for the body."
        )
    description = record.get("description")
    if description:
        sentences.append(str(description))
    return " ".join(sentences)


def build_search_blob(record: dict[str, object]) -> str:
    tokens = [
        record.get("name"),
        record.get("kind"),
        record.get("class_label"),
        record.get("primary"),
        record.get("zone"),
        record.get("description"),
        record.get("discoverer"),
        record.get("provisional_designation"),
        record.get("iau_number"),
    ]
    return " ".join(str(token) for token in tokens if token).lower()


def build_bundle() -> dict[str, object]:
    planet_physics = parse_planet_physics(read_required_text(RAW_FILES["planet_physics"]))
    satellite_physics = parse_satellite_physics(
        read_required_text(RAW_FILES["satellite_physics"])
    )
    satellite_discovery, system_counts = parse_satellite_discovery(
        read_required_text(RAW_FILES["satellite_discovery"])
    )
    usgs_names = parse_usgs_names(read_required_text(RAW_FILES["usgs_names"]))

    bodies: list[dict[str, object]] = []
    moons_by_primary: dict[str, list[dict[str, object]]] = {name: [] for name in PRIMARY_ORDER}

    for primary_name in PRIMARY_ORDER:
        meta = PRIMARY_META[primary_name]
        phys = planet_physics.get(primary_name, {})
        usgs = usgs_names.get((primary_name, primary_name), {})
        moon_count = system_counts.get(primary_name, 0)
        if primary_name == "Earth":
            moon_count = 1

        record: dict[str, object] = {
            "id": slugify(primary_name),
            "name": primary_name,
            "kind": meta["kind"],
            "class_label": meta["class_label"],
            "zone": meta["zone"],
            "primary": None,
            "system": primary_name,
            "rings": meta["rings"],
            "moon_count": moon_count,
            "tagline": meta["tagline"],
            "sort_order": PRIMARY_ORDER.index(primary_name),
            "description": usgs.get("description"),
            "discovery_date": usgs.get("discovery_date"),
            "discovery_location": usgs.get("discovery_location"),
            "discoverer": usgs.get("discoverer"),
            "equatorial_radius_km": phys.get("equatorial_radius_km"),
            "mean_radius_km": phys.get("mean_radius_km"),
            "mass_10e24_kg": phys.get("mass_10e24_kg"),
            "density_g_cm3": phys.get("bulk_density_g_cm3"),
            "rotation_period_days": phys.get("rotation_period_days"),
            "orbital_period_years": phys.get("orbital_period_years"),
            "visual_magnitude": phys.get("visual_magnitude"),
            "geometric_albedo": phys.get("geometric_albedo"),
            "gravity_m_s2": phys.get("gravity_m_s2"),
            "escape_velocity_km_s": phys.get("escape_velocity_km_s"),
            "measurement_tier": "full primary parameters",
            "source_urls": [
                "https://ssd.jpl.nasa.gov/planets/phys_par.html",
                "https://planetarynames.wr.usgs.gov/Page/Planets",
            ],
        }
        record["summary"] = build_primary_summary(record)
        record["search_blob"] = build_search_blob(record)
        bodies.append(record)

    for (primary, discovered_name), discovery in satellite_discovery.items():
        if primary not in PRIMARY_META:
            continue
        join_name = discovery["iau_name"] or discovered_name
        phys = satellite_physics.get((primary, join_name), {})
        if not phys:
            phys = satellite_physics.get((primary, discovered_name), {})
        usgs_key = (primary, join_name)
        usgs = usgs_names.get(usgs_key) or usgs_names.get((primary, discovered_name)) or {}
        provisional = discovery.get("provisional_designation")
        display_name = join_name if discovery.get("iau_name") else discovered_name
        measurement_tier = (
            "physical parameters"
            if phys.get("radius_km") is not None or phys.get("density_g_cm3") is not None
            else "discovery metadata"
        )
        radius = phys.get("radius_km")
        if radius is not None:
            size_class = "major moon" if radius >= 500 else "moon"
        else:
            size_class = "moon"

        record = {
            "id": slugify(f"{primary}-{display_name}"),
            "name": display_name,
            "kind": "moon",
            "class_label": size_class,
            "zone": PRIMARY_META[primary]["zone"],
            "primary": primary,
            "system": primary,
            "rings": False,
            "moon_count": None,
            "tagline": None,
            "sort_order": body_sort_order(
                primary,
                phys.get("code"),
                discovery.get("discovery_year"),
                display_name,
            ),
            "description": usgs.get("description"),
            "discovery_date": usgs.get("discovery_date"),
            "discovery_location": usgs.get("discovery_location"),
            "discoverer": discovery.get("discoverer") or usgs.get("discoverer"),
            "discovery_year": discovery.get("discovery_year"),
            "iau_number": discovery.get("iau_number"),
            "iau_name": discovery.get("iau_name"),
            "provisional_designation": provisional,
            "is_named": discovery.get("is_named", False),
            "code": phys.get("code"),
            "gm_km3_s2": phys.get("gm_km3_s2"),
            "mean_radius_km": radius,
            "radius_km": radius,
            "density_g_cm3": phys.get("density_g_cm3"),
            "measurement_tier": measurement_tier,
            "source_urls": [
                "https://ssd.jpl.nasa.gov/sats/discovery.html",
                "https://ssd.jpl.nasa.gov/sats/phys_par/",
                "https://planetarynames.wr.usgs.gov/Page/Planets",
            ],
        }
        record["summary"] = build_moon_summary(record)
        record["search_blob"] = build_search_blob(record)
        moons_by_primary[primary].append(record)

    if "Earth" in moons_by_primary and not moons_by_primary["Earth"]:
        earth_phys = satellite_physics.get(("Earth", "Moon"), {})
        earth_usgs = usgs_names.get(("Earth", "Moon"), {})
        earth_moon = {
            "id": "earth-moon",
            "name": "Moon",
            "kind": "moon",
            "class_label": "major moon",
            "zone": "inner",
            "primary": "Earth",
            "system": "Earth",
            "rings": False,
            "moon_count": None,
            "tagline": None,
            "sort_order": body_sort_order("Earth", earth_phys.get("code"), None, "Moon"),
            "description": earth_usgs.get("description"),
            "discovery_date": earth_usgs.get("discovery_date"),
            "discovery_location": earth_usgs.get("discovery_location"),
            "discoverer": earth_usgs.get("discoverer"),
            "discovery_year": None,
            "iau_number": None,
            "iau_name": "Moon",
            "provisional_designation": None,
            "is_named": True,
            "code": earth_phys.get("code"),
            "gm_km3_s2": earth_phys.get("gm_km3_s2"),
            "mean_radius_km": earth_phys.get("radius_km"),
            "radius_km": earth_phys.get("radius_km"),
            "density_g_cm3": earth_phys.get("density_g_cm3"),
            "measurement_tier": "physical parameters",
            "source_urls": [
                "https://ssd.jpl.nasa.gov/sats/phys_par/",
                "https://planetarynames.wr.usgs.gov/Page/Planets",
            ],
        }
        earth_moon["summary"] = build_moon_summary(earth_moon)
        earth_moon["search_blob"] = build_search_blob(earth_moon)
        moons_by_primary["Earth"].append(earth_moon)

    for primary in PRIMARY_ORDER:
        moons = sorted(
            moons_by_primary[primary],
            key=lambda item: (
                item.get("sort_order", 999999),
                item.get("name", ""),
            ),
        )
        bodies.extend(moons)

    systems = []
    for primary in PRIMARY_ORDER:
        primary_record = next(body for body in bodies if body["id"] == slugify(primary))
        moons = [body for body in bodies if body.get("primary") == primary]
        ranked_moons = sorted(
            moons,
            key=lambda item: (
                item.get("mean_radius_km") is None,
                -(item.get("mean_radius_km") or 0),
                item.get("sort_order", 999999),
            ),
        )
        systems.append(
            {
                "name": primary,
                "kind": primary_record["kind"],
                "class_label": primary_record["class_label"],
                "zone": primary_record["zone"],
                "tagline": primary_record["tagline"],
                "body_count": 1 + len(moons),
                "moon_count": len(moons),
                "named_moon_count": sum(1 for moon in moons if moon.get("is_named")),
                "measured_moon_count": sum(
                    1 for moon in moons if moon.get("measurement_tier") == "physical parameters"
                ),
                "headline_bodies": [primary]
                + [moon["name"] for moon in ranked_moons[:4]],
            }
        )

    moon_count = sum(1 for body in bodies if body["kind"] == "moon")
    measured_moon_count = sum(
        1
        for body in bodies
        if body["kind"] == "moon" and body.get("measurement_tier") == "physical parameters"
    )
    named_moon_count = sum(
        1 for body in bodies if body["kind"] == "moon" and body.get("is_named")
    )

    metadata = {
        "title": "Solar System Atlas",
        "snapshot_date": str(date.today()),
        "default_selection_id": "earth",
        "statistics": {
            "primary_world_count": len(PRIMARY_ORDER),
            "planet_count": 8,
            "dwarf_planet_count": 1,
            "moon_count": moon_count,
            "named_moon_count": named_moon_count,
            "measured_moon_count": measured_moon_count,
            "total_body_count": len(bodies),
        },
        "notes": [
            "Moon roster uses JPL Satellite Discovery Circumstances plus Earth's Moon from the JPL Satellite Physical Parameters table.",
            "JPL's satellite physical-parameter table only covers a measured subset of moons, so many small moons are discovery-only in this first pass.",
            "The atlas currently provides procedural visuals for universal coverage and is ready for future official image and basemap backfills.",
        ],
        "dataset_catalog": PUBLIC_DATASETS,
        "raw_sources": {
            key: str(path.relative_to(ROOT)) for key, path in RAW_FILES.items()
        },
    }

    return {
        "metadata": metadata,
        "systems": systems,
        "bodies": bodies,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--output",
        default=str(OUTPUT_PATH),
        help="Output JS bundle path.",
    )
    args = parser.parse_args()

    bundle = build_bundle()
    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        "window.SOLAR_SYSTEM_ATLAS_DATA = "
        + json.dumps(bundle, indent=2, ensure_ascii=False)
        + ";\n",
        encoding="utf-8",
    )
    print(output_path)


if __name__ == "__main__":
    main()
