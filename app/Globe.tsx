const nodes = [
  [241, 332],
  [322, 403],
  [590, 492],
  [789, 521],
  [697, 269],
  [748, 233],
  [367, 306],
  [477, 485],
  [341, 474],
  [378, 836],
  [567, 337],
  [675, 425],
];
export default function Globe() {
  return (
    <div className="globe" aria-hidden>
      <img src="/earth.webp" alt="" fetchPriority="high" />
      <svg viewBox="0 0 1000 1000">
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            cx="500"
            cy="500"
            rx={498 + i * 37}
            ry={155 + i * 82}
            transform={"rotate(" + (-29 + i * 55) + " 500 500)"}
            stroke="#96bfff"
            strokeOpacity=".28"
            strokeWidth=".6"
            fill="none"
            strokeDasharray={i === 1 ? "2 4" : undefined}
          />
        ))}
        {[
          [0, 4],
          [0, 1],
          [1, 2],
          [6, 5],
          [7, 4],
          [8, 2],
          [2, 3],
          [8, 9],
          [6, 10],
          [1, 7],
          [2, 11],
          [11, 4],
          [0, 8],
          [2, 9],
          [6, 1],
          [10, 2],
        ].map(([a, b], i) => {
          const [x, y] = nodes[a],
            [u, v] = nodes[b],
            d =
              "M" +
              x +
              " " +
              y +
              " Q" +
              ((x + u) / 2 - 45) +
              " " +
              (Math.min(y, v) - Math.hypot(x - u, y - v) * 0.37) +
              " " +
              u +
              " " +
              v;
          return (
            <g key={i} fill="none">
              <path
                d={d}
                stroke="#9bbfff"
                strokeOpacity=".57"
                strokeWidth=".85"
              />
              <path
                className="ray"
                d={d}
                pathLength="100"
                stroke="white"
                strokeWidth="1.6"
                strokeDasharray="5 95"
                style={{
                  animationDelay: -i * 1.37 + "s",
                  animationDuration: 4 + (i % 5) + "s",
                }}
              />
            </g>
          );
        })}
        {nodes.map(([x, y], i) => (
          <g key={x} transform={"translate(" + x + " " + y + ")"}>
            <circle r="15" fill="#367bff" style={{ filter: "blur(7px)" }} />
            <circle r="7" fill="#9adfff" style={{ filter: "blur(4px)" }} />
            <circle r="3.1" fill="white" />
            <circle
              className="pulse"
              style={{ animationDelay: -i * 0.72 + "s" }}
              r="10"
              stroke="#bddaff"
              fill="none"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
