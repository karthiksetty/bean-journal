// The poster-style cup on a coloured tile. Styled by the Learn page's .pe-tile rules.
export default function Cup({ tile, cof }) {
  return (
    <div className="pe-tile" style={{ background: tile }}>
      <div className="pe-tile-shadow" />
      <div className="pe-cup"><div style={{ background: `radial-gradient(circle at 42% 38%,${cof[0]} 0 22%,${cof[1]} 75%)` }} /></div>
    </div>
  );
}
