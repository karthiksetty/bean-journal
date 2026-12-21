"use client";
import { useEffect, useRef, useState } from "react";
import Cup from "../lib/Cup";
import { dbToBean } from "../lib/beans";
import { LAND, SHAPES } from "../lib/coffee-map";
import { supabase } from "../lib/supabase-browser";
import { AREAS, COUNTRIES, FAMILIES, beanCountries, beanFamilies, varietyFamily } from "../lib/varieties";

const css = `
  .vg-mine { padding-top: 10px; border-top: 2px solid #161210; }
  .vg-mine ul { list-style: none; margin-top: 6px; }
  .vg-mine li { display: flex; justify-content: space-between; gap: 12px; padding: 3px 0; font: 500 14px/1.35 'Space Grotesk', sans-serif; }
  .vg-mine li span:last-child { flex: none; font: 500 12px/1.6 'DM Mono', monospace; }
  .vg-mine summary { cursor: pointer; padding-top: 4px; font: 700 13px 'Space Grotesk', sans-serif; text-decoration: underline; text-underline-offset: 3px; }
  .vg-btn { padding: 9px 12px; border: 2px solid #161210; border-radius: 0; background: #F3ECDD; color: #161210; cursor: pointer; font: 700 13.5px 'Space Grotesk', sans-serif; }
  .vg-btn[aria-pressed="true"] { background: #161210; color: #F3ECDD; }
  @media (hover: hover) { .vg-btn:hover { background: #161210; color: #F3ECDD; } }
  .vg-btn:focus-visible { outline: 3px solid #D2483A; outline-offset: 2px; }
  .pe-card-body > .vg-btn { align-self: flex-start; margin-top: auto; }
  .vg-note { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr); gap: 16px 28px; margin-top: 22px; padding: 20px; background: #161210; color: #F3ECDD; }
  .vg-note > ul { padding-left: 18px; }
  .vg-note li + li { margin-top: 8px; }
  .vg-note li { font: 400 15px/1.5 'Space Grotesk', sans-serif; }
  .vg-note h3 { color: #D9A441; }
  .vg-note .vg-mine { grid-column: 1 / -1; border-color: #F3ECDD; }
  .vg-note .pe-label { background: #D9A441; color: #161210; }

  .vg-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
  .vg-map { border: 2.5px solid #161210; background: #C9D3CC; }
  .vg-map svg { display: block; width: 100%; height: auto; max-height: 600px; }
  .vg-land { fill: #E4DCCB; }
  .vg-country { fill: #D9A441; stroke: #161210; stroke-width: .8px; vector-effect: non-scaling-stroke; cursor: pointer; }
  .vg-country.mine { fill: #D2483A; }
  .vg-country.off { fill: #D3C9B4; }
  .vg-country.on { fill: #161210; stroke: #F3ECDD; }
  .vg-legend { display: flex; flex-wrap: wrap; gap: 6px 18px; margin: 10px 0 20px; }
  .vg-legend span { display: inline-flex; align-items: center; gap: 7px; }
  .vg-legend i { width: 14px; height: 14px; border: 1.5px solid #161210; }
  .vg-below { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr); gap: 24px; align-items: start; }
  .vg-detail { padding: 18px; border: 2.5px solid #161210; }
  .vg-detail h3 { margin-bottom: 14px; }
  .vg-detail .pe-row + .pe-row, .vg-detail .vg-mine { margin-top: 12px; }
  .vg-area + .vg-area { margin-top: 16px; }
  .vg-area div { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 7px; }
  .vg-area .off { opacity: .5; }
  @media (max-width: 720px) { .vg-note, .vg-below { grid-template-columns: minmax(0, 1fr); } }
`;

const VIEWS = { "World": "0 0 360 136", "Americas": "70 44 82 60", "Africa & Arabia": "186 54 58 48", "Asia & Pacific": "245 44 90 56" };

function MyBeans({ beans }) {
  if (!beans.length) return null;
  const sorted = [...beans].sort((a, b) => b.myRating - a.myRating);
  const list = some => (
    <ul>{some.map(bean => <li key={bean.id}><span>{bean.name}</span><span>{bean.myRating ? `${bean.myRating}/5` : "Not rated"}</span></li>)}</ul>
  );
  return (
    <div className="vg-mine">
      <span className="pe-label">From my journal</span>
      {list(sorted.slice(0, 3))}
      {sorted.length > 3 && <details><summary>{sorted.length - 3} more</summary>{list(sorted.slice(3))}</details>}
    </div>
  );
}

// Loads the owner's beans in the browser. The database returns none to anyone else.
export default function LearnVarieties() {
  const [beans, setBeans] = useState([]);
  useEffect(() => {
    let live = true;
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      const { data } = await supabase.from("beans").select("*");
      if (live && data) setBeans(data.map(dbToBean));
    })().catch(() => {});
    return () => { live = false; };
  }, []);
  return <VarietyGuide beans={beans} />;
}

export function VarietyGuide({ beans }) {
  const [family, setFamily] = useState(null);
  const [country, setCountry] = useState(null);
  const [view, setView] = useState("World");
  const mapRef = useRef(null);

  const familyBeans = key => beans.filter(bean => beanFamilies(bean).includes(key));
  const countryBeans = name => beans.filter(bean => beanCountries(bean).includes(name));
  const unplaced = [...new Set(beans.flatMap(bean => bean.variety))].filter(name => name.toLowerCase() !== "arabica" && !varietyFamily(name));

  const picked = COUNTRIES.find(place => place.name === country);
  const isOff = place => !!family && !place.families.includes(family);
  const scale = Number(VIEWS[view].split(" ")[2]) / 360;
  // Paint the picked country last so its outline is not covered by its neighbours.
  const drawn = [...COUNTRIES].sort((a, b) => (a.name === country) - (b.name === country));

  const pick = place => {
    setCountry(place.name);
    if (view !== "World") setView(place.area);
  };
  const showOnMap = key => {
    setFamily(key);
    setView("World");
    mapRef.current?.scrollIntoView({ block: "start" });
  };
  const shade = place => `vg-country${place.name === country ? " on" : isOff(place) ? " off" : countryBeans(place.name).length ? " mine" : ""}`;

  return (
    <>
      <style>{css}</style>
      <section className="pe-panel" id="varieties">
        <div className="pe-head"><h2>Varieties</h2><span className="pe-mono">05 · What kind of coffee tree it came from</span></div>
        <p className="pe-intro">Coffee trees come in varieties, the way apples do. Most names on a bag fall into one of these six groups. The tastes are tendencies: where it grew, the process and the roast all matter too.</p>
        <div className="pe-tiles">
          {FAMILIES.map(item => (
            <div className="pe-card" key={item.key}>
              <Cup tile={item.tile} cof={item.cof} />
              <div className="pe-card-body" style={{ flex: 1 }}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
                <div className="pe-row"><span className="pe-label">Tastes like</span>{item.tastes}</div>
                <div className="pe-row"><span className="pe-label">On the bag</span>{item.names}</div>
                <MyBeans beans={familyBeans(item.key)} />
                <button type="button" className="vg-btn" onClick={() => showOnMap(item.key)}>See where it grows</button>
              </div>
            </div>
          ))}
        </div>
        <div className="vg-note">
          <h3>Names that mislead</h3>
          <ul>
            <li><b>Pink Bourbon</b> is not a Bourbon. Genetic tests place it with the Ethiopian landraces, and early results say the same of Bourbon Aji.</li>
            <li><b>Typica Mejorado</b>, or Improved Typica, is not simply a better Typica either.</li>
            <li><b>Sidra and Ombligon</b> are still debated, and different trees may be sold under one name.</li>
            <li><b>Gesha and Geisha</b> are two spellings of the same variety.</li>
            <li><b>A bold process</b> can hide the variety. To taste the tree itself, start with a washed coffee.</li>
          </ul>
          <MyBeans beans={familyBeans("puzzles")} />
          {unplaced.length > 0 && <div className="vg-mine"><span className="pe-label">In my journal, not placed yet</span><p>{unplaced.join(", ")}</p></div>}
        </div>
      </section>

      <section className="pe-panel" id="map" ref={mapRef}>
        <div className="pe-head"><h2>Where it grows</h2><span className="pe-mono">06 · The coffee belt</span></div>
        <p className="pe-intro">Coffee likes the warm band around the equator, and the best arabica usually grows high up, where cool nights slow the fruit down. Pick a country to see what to expect from it.</p>
        <div className="vg-bar" role="group" aria-label="Variety group">
          <button type="button" className="vg-btn" aria-pressed={!family} onClick={() => setFamily(null)}>All varieties</button>
          {FAMILIES.map(item => <button type="button" key={item.key} className="vg-btn" aria-pressed={family === item.key} onClick={() => setFamily(item.key)}>{item.name}</button>)}
        </div>
        <div className="vg-map">
          <svg viewBox={VIEWS[view]} role="img" aria-label="World map of coffee-growing countries. The same countries are listed as buttons below.">
            <path className="vg-land" d={LAND} />
            {drawn.map(place => (
              <g key={place.name} onClick={() => pick(place)}>
                <title>{place.name}</title>
                <path className={shade(place)} d={SHAPES[place.name]} />
                {place.at && <circle className={shade(place)} cx={place.at[0] + 180} cy={80 - place.at[1]} r={2 * Math.max(scale, 0.4)} />}
              </g>
            ))}
          </svg>
        </div>
        <div className="vg-legend pe-mono">
          <span><i style={{ background: "#D9A441" }} />Grows coffee</span>
          {beans.length > 0 && <span><i style={{ background: "#D2483A" }} />In my journal: {COUNTRIES.filter(place => countryBeans(place.name).length).length} countries</span>}
          {family && <span><i style={{ background: "#D3C9B4" }} />Less common there</span>}
        </div>
        <div className="vg-bar" role="group" aria-label="Zoom">
          {Object.keys(VIEWS).map(name => <button type="button" key={name} className="vg-btn" aria-pressed={view === name} onClick={() => setView(name)}>{name}</button>)}
        </div>
        <div className="vg-below">
          <div className="vg-detail" aria-live="polite">
            {picked ? (
              <>
                <h3>{picked.name}</h3>
                <div className="pe-row"><span className="pe-label">Tastes like</span>{picked.tastes}</div>
                <div className="pe-row"><span className="pe-label">Common varieties</span>{picked.varieties}</div>
                <div className="pe-row"><span className="pe-label">Regions on the bag</span>{picked.regions}</div>
                <MyBeans beans={countryBeans(picked.name)} />
              </>
            ) : <p>Pick a country on the map or from the list.</p>}
          </div>
          <div>
            {AREAS.map(area => (
              <div className="vg-area" key={area}>
                <span className="pe-label">{area}</span>
                <div>
                  {COUNTRIES.filter(place => place.area === area).map(place => {
                    const count = countryBeans(place.name).length;
                    return <button type="button" key={place.name} className={`vg-btn${isOff(place) ? " off" : ""}`} aria-pressed={place.name === country} onClick={() => pick(place)}>{place.name}{count > 0 && ` · ${count}`}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
