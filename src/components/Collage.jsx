import React from 'react';
import { LogoMark } from './Logo.jsx';

/*
  Illustrations for each deployment stage, built in HTML/CSS from REST's own
  dashboard data so they stay crisp and editable. Boxes are positioned in % of a
  square artboard; text is sized in cqw so each collage scales as one piece.
*/

const box = (l, t, w, h, z = 1) => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, zIndex: z });

function Win({ title, className = '', style, children, live }) {
  return (
    <div className={`win ${className}`} style={style}>
      <div className="win__bar">
        <i className="a" />
        <i />
        <i />
        <span>{title}</span>
        {live && <em className="live">LIVE</em>}
      </div>
      <div className="win__body">{children}</div>
    </div>
  );
}

const Dot = ({ s = 'ok' }) => <i className={`st st--${s}`} />;

const ASSETS = [
  ['Cold room 2', '-18.2 °C', 'ok'],
  ['Generator A', 'Fuel 22%', 'warn'],
  ['Borehole pump', '2.4 bar', 'ok'],
  ['Grid supply', '231 V', 'ok'],
  ['Inverter 1', '94% eff.', 'ok'],
  ['Compressor B', 'Temp 74 °C', 'warn'],
  ['Water tank', '78% full', 'ok'],
];

function AssetList({ rows = 5 }) {
  return (
    <ul className="assets">
      {ASSETS.slice(0, rows).map(([n, v, s]) => (
        <li key={n}>
          <Dot s={s} />
          <span>{n}</span>
          <b>{v}</b>
        </li>
      ))}
    </ul>
  );
}

function Kpi({ label, value, sub, style, tone }) {
  return (
    <div className={`kpi ${tone ? `kpi--${tone}` : ''}`} style={style}>
      <span>{label}</span>
      <b>{value}</b>
      <em>{sub}</em>
    </div>
  );
}

/* 01 · Map the operation */
function MapOp() {
  const pins = [
    [18, 22, 'ok'],
    [62, 18, 'warn'],
    [40, 52, 'ok'],
    [76, 60, 'ok'],
    [24, 74, 'ok'],
  ];
  return (
    <>
      <div className="panel" style={box(4, 14, 92, 56, 0)} />
      <Win title="Site walk · Site 01" className="win--ivory" style={box(0, 0, 62, 56, 1)}>
        <div className="plan">
          <i className="room r1" />
          <i className="room r2" />
          <i className="room r3" />
          {pins.map(([x, y, s], i) => (
            <span key={i} className={`pin pin--${s}`} style={{ left: `${x}%`, top: `${y}%` }}>
              {String(i + 1).padStart(2, '0')}
            </span>
          ))}
        </div>
      </Win>
      <Win title="Asset inventory" className="win--ivory" style={box(44, 30, 56, 50, 2)}>
        <AssetList rows={5} />
      </Win>
      <div className="card card--navy" style={box(6, 62, 44, 34, 3)}>
        <span className="card__label">Downtime & risk audit</span>
        <div className="bars">
          {[62, 38, 80, 24, 50].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} className={i === 2 ? 'hot' : ''} />
          ))}
        </div>
      </div>
    </>
  );
}

/* 02 · Design the control layer */
function Design() {
  return (
    <>
      <div className="panel" style={box(0, 16, 100, 58, 0)} />
      <Win title="Sensor & controller spec" className="win--ivory" style={box(2, 4, 56, 46, 1)}>
        <ul className="spec">
          <li><span>Temp probe</span><b>×4</b></li>
          <li><span>Fuel level</span><b>×2</b></li>
          <li><span>Pressure</span><b>×1</b></li>
          <li><span>Access ctrl</span><b>×1</b></li>
          <li><span>GPS tracker</span><b>×6</b></li>
        </ul>
      </Win>
      <Win title="Alert logic" className="win--navy" style={box(40, 26, 58, 40, 2)}>
        <div className="rule">
          <p><em>IF</em> Cold room 2</p>
          <p><b>temp &gt; -15 °C</b></p>
          <p><em>FOR</em> 5 min</p>
          <p className="then"><em>THEN</em> SMS + escalate</p>
        </div>
      </Win>
      <div className="card card--ivory" style={box(10, 58, 46, 36, 3)}>
        <span className="card__label">Access model</span>
        <div className="roles">
          <span className="on">Ops lead</span>
          <span className="on">Security</span>
          <span>Fleet</span>
          <span>Finance</span>
        </div>
      </div>
    </>
  );
}

/* 03 · Deploy in stages */
function Deploy() {
  const stages = [
    ['Pilot · cold chain', 100, 'done'],
    ['Rollout · 3 sites', 64, 'run'],
    ['Fleet & security', 18, 'next'],
  ];
  return (
    <>
      <div className="panel" style={box(6, 12, 88, 60, 0)} />
      <Win title="Rollout plan" className="win--ivory" style={box(0, 2, 64, 52, 1)}>
        <ul className="stages">
          {stages.map(([n, v, s]) => (
            <li key={n} className={s}>
              <span>{n}</span>
              <div className="track">
                <i style={{ width: `${v}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </Win>
      <div className="card card--navy" style={box(52, 22, 46, 44, 2)}>
        <LogoMark className="card__mark" />
        <span className="card__label">On-site team training</span>
        <b className="card__big">3/5</b>
        <em className="card__sub">sessions complete</em>
      </div>
      <Win title="Rollout standards" className="win--ivory" style={box(12, 58, 54, 38, 3)}>
        <ul className="checks">
          <li>Pilot the top workflow</li>
          <li>Documented rollout standards</li>
          <li className="todo">Handover & sign-off</li>
        </ul>
      </Win>
    </>
  );
}

/* 04 · Improve with data */
function Improve() {
  const opened = [8, 14, 10, 18, 12, 9, 6];
  const resolved = [7, 13, 10, 16, 12, 9, 6];
  return (
    <>
      <div className="panel" style={box(0, 14, 100, 56, 0)} />
      <Win title="Alerts opened vs resolved" className="win--ivory" style={box(2, 0, 66, 54, 1)} live>
        <div className="chart">
          {opened.map((o, i) => (
            <div className="col" key={i}>
              <i className="o" style={{ height: `${o * 5}%` }} />
              <i className="r" style={{ height: `${resolved[i] * 5}%` }} />
            </div>
          ))}
        </div>
      </Win>
      <Kpi label="Assets online" value="128/131" sub="Across 6 sites" tone="navy" style={box(58, 28, 40, 30, 2)} />
      <div className="card card--ivory" style={box(8, 60, 58, 34, 3)}>
        <span className="card__label">Threshold · Generator A</span>
        <div className="slider">
          <i className="fill" />
          <i className="knob" />
        </div>
        <em className="card__sub">Alert when fuel &lt; 25%</em>
      </div>
      <Kpi label="Security readiness" value="86%" sub="Coverage online" tone="azure" style={box(70, 62, 30, 30, 4)} />
    </>
  );
}

/* Shown on the slab's face at the end of the scroll story */
function Live() {
  return (
    <>
      <Win title="REST operations" className="win--ivory" style={box(0, 0, 100, 100, 1)} live>
        <div className="live-grid">
          <Kpi label="Assets online" value="128/131" sub="Across 6 sites" />
          <Kpi label="Security events" value="30" sub="28 resolved automatically" />
          <Kpi label="Open alerts" value="3" sub="1 needs attention" tone="azure" />
          <Kpi label="Fleet active" value="46/52" sub="Vehicles reporting" />
          <div className="live-list">
            <span className="card__label">Asset status</span>
            <AssetList rows={6} />
          </div>
        </div>
      </Win>
    </>
  );
}

const VARIANTS = { map: MapOp, design: Design, deploy: Deploy, improve: Improve, live: Live };

export default function Collage({ variant }) {
  const V = VARIANTS[variant] || MapOp;
  return (
    <div className={`collage collage--${variant}`}>
      <div className="collage__art">
        <V />
      </div>
      {variant !== 'live' && <div className="collage__shadow" />}
    </div>
  );
}
