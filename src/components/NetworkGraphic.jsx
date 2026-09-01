const nodes = [
  { id: 'a', x: 60, y: 40, r: 5, big: false },
  { id: 'b', x: 170, y: 20, r: 4, big: false },
  { id: 'c', x: 260, y: 70, r: 7, big: true },
  { id: 'd', x: 40, y: 140, r: 4, big: false },
  { id: 'e', x: 150, y: 130, r: 8, big: true },
  { id: 'f', x: 270, y: 170, r: 4, big: false },
  { id: 'g', x: 90, y: 230, r: 5, big: false },
  { id: 'h', x: 210, y: 250, r: 6, big: true },
  { id: 'i', x: 30, y: 300, r: 4, big: false },
  { id: 'j', x: 140, y: 330, r: 5, big: false },
  { id: 'k', x: 250, y: 320, r: 4, big: false }
];

const edges = [
  ['a', 'c'],
  ['a', 'd'],
  ['b', 'c'],
  ['b', 'e'],
  ['c', 'e'],
  ['c', 'f'],
  ['d', 'e'],
  ['e', 'f'],
  ['e', 'g'],
  ['e', 'h'],
  ['f', 'h'],
  ['g', 'h'],
  ['g', 'i'],
  ['g', 'j'],
  ['h', 'k'],
  ['i', 'j'],
  ['j', 'k']
];

function find(id) {
  return nodes.find((n) => n.id === id);
}

export default function NetworkGraphic() {
  return (
    <svg
      viewBox="0 0 300 360"
      className="h-full w-full"
      aria-hidden="true"
    >
      <g stroke="#3454D1" strokeOpacity="0.22" strokeWidth="1">
        {edges.map(([from, to]) => {
          const a = find(from);
          const b = find(to);
          return <line key={from + to} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
        })}
      </g>
      <g>
        {nodes.map((n) => (
          <circle
            key={n.id}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={n.big ? '#3454D1' : '#F7F7F5'}
            stroke={n.big ? '#3454D1' : '#8B8BA0'}
            strokeWidth={n.big ? 0 : 1.3}
          />
        ))}
      </g>
    </svg>
  );
}
