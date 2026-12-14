import type { ReactNode } from "react";
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
function art(name: string, s: number): ReactNode {
  switch (name) {
    case "kubestale":
      return (
        <>
          <path d="M92 180H200L300 78H456M200 180H456M200 180L300 282H456" className="stream" />
          <g transform="translate(95 180)">
            <path fill="#142747" d="M-58 -33 0 -66 58 -33V33L0 66 -58 33Z" />
            <circle r="35" strokeDasharray="3 7" className="orbit" />
            <text y="6">v2</text>
          </g>
          {[78, 180, 282].map((y, i) => (
            <g key={y} transform={`translate(412 ${y})`} stroke={i === 1 ? "#ff9676" : "#94fff5"}>
              <rect x="-58" y="-35" width="116" height="70" rx="9" fill="#0c1b31" />
              <text y="6">{i === 1 ? "v1" : "v2"}</text>
              {i === 1 && <circle r={s === 2 ? 70 : 60} className="pulse" />}
            </g>
          ))}
        </>
      );
    case "nullfilter":
      return (
        <>
          <g transform="translate(270 180)">
            {seq(7).map((i) => (
              <circle key={i} r={40 + i * 18} opacity={1 - i * 0.11} />
            ))}
            <g className="orbit">
              <path d="M0 0L-76 -133A153 153 0 0 1 0 -153Z" fill="#79ffdc38" />
              <path d="M0 0V-153" />
            </g>
            <path d="M0 -63L55 -42V6Q51 46 0 70Q-51 46 -55 6V-42Z" fill="#102f39" />
            <path d="M-22 0L-5 18 27 -17" strokeWidth="5" className="ink" />
          </g>
          {[80, 155, 230].map((x, i) => (
            <circle
              cx={x + 100}
              cy={i === 1 ? 52 : 260}
              key={x}
              r={s === i ? 9 : 4}
              fill="currentColor"
            />
          ))}
        </>
      );
    case "Voxgig Resend SDK":
      return (
        <>
          <rect x="34" y="75" width="212" height="212" rx="10" fill="#121c30" />
          <path d="M34 114H246" />
          {seq(6).map((i) => (
            <path
              key={i}
              d={`M${60 + (i % 3) * 12} ${140 + i * 22}h${[95, 60, 118, 92, 55, 109][i]}`}
              className="ink"
              strokeWidth="7"
              stroke={i % 2 ? "#958eff" : "#76fddd"}
            />
          ))}
          <path d="M246 182H465" className="stream" />
          <g className="deliver">
            <rect x="326" y="122" width="174" height="120" rx="6" fill="#30285e" />
            <path d="M326 122L413 193 500 122M326 242L390 174M500 242L436 174" />
          </g>
        </>
      );
    case "Waymark":
      return (
        <>
          {seq(19).map((i) => (
            <path
              key={i}
              d={`M0 ${80 + i * 16} Q95 ${-25 + i * 18} 206 ${121 + i * 11} T540 ${89 + i * 15}`}
              opacity=".24"
            />
          ))}
          <path className="ink" strokeWidth="4" d="M55 261Q242 299 175 190T310 142T470 66" />
          {[
            [55, 261],
            [175, 190],
            [470, 66],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="9" fill="#090a15" />
              {i === s && <circle cx={x} cy={y} r="25" className="pulse" />}
            </g>
          ))}
        </>
      );
    case "ai-producer-platform":
      return (
        <>
          {seq(78).map((i) => {
            const h = 12 + Math.abs(Math.sin(i * 0.27) * Math.cos(i * 0.063)) * 115;
            return (
              <path
                key={i}
                className="equalize"
                style={{ animationDelay: -i * 0.12 + "s" }}
                d={`M${40 + i * 6} ${180 - h}v${2 * h}`}
                strokeWidth="4"
                stroke={i < 24 + s * 20 ? "#ff9cca" : "#8a8bff"}
              />
            );
          })}
          <path d="M40 43V317" className="playhead" stroke="#fff" />
        </>
      );
    case "Computer Guardian":
      return (
        <>
          <path d="M46 109V74H130L157 103H279V268H46Z" fill="#153d55" />
          {[0, 1].map((i) => (
            <g key={i} className={i ? "quarantine" : ""}>
              <path fill="#182535" d={`M${80 + i * 75} 130h82v111h-82Z`} />
              <path d={`M${94 + i * 75} 160h54m-54 18h32m-32 18h45`} />
            </g>
          ))}
          <rect x="350" y="113" width="148" height="145" rx="17" strokeDasharray="6 6" />
          <text x="425" y="295">
            Review
          </text>
        </>
      );
    case "SnowRoad":
      return (
        <>
          <circle cx="370" cy="111" r="73" fill="#ffb68f" stroke="none" />
          <path d="M0 310L150 80 239 199 322 130 540 330Z" fill="#365174" />
          <path d="M0 327L150 80 99 259 176 211 231 328Z" fill="#b9e6ff" />
          <path d="M116 330L358 175 540 264V330Z" fill="#102439" />
          <path d="M10 250L528 45" />
          <g className="cable">
            <path d="M95 216V246" />
            <rect x="64" y="244" width="62" height="45" rx="10" fill="#f17458" />
            <path d="M71 253H119V270H71Z" fill="#081e35" />
          </g>
          {seq(39).map((i) => (
            <circle
              key={i}
              cx={(i * 127) % 540}
              cy={(i * 91) % 301}
              r={1 + (i % 3)}
              fill="white"
              className="snow"
            />
          ))}
        </>
      );
    case "Local intelligence":
      return (
        <>
          <rect x="29" y="71" width="157" height="215" rx="8" />
          <path d="M29 103H186" />
          {seq(7).map((i) => (
            <path key={i} d={`M46 ${125 + i * 22}h${120 - (i % 3) * 25}`} opacity=".55" />
          ))}
          <path d="M183 115L270 180 183 239M270 180H379" className="stream" />
          <g transform="translate(270 180)">
            <rect x="-47" y="-47" width="94" height="94" rx="14" fill="#19283d" />
            <text y="6">Qwen</text>
          </g>
          <g className="rise">
            {[124, 180, 236].map((y) => (
              <g key={y}>
                <ellipse cx="437" cy={y} rx="56" ry="19" fill="#204554" />
              </g>
            ))}
            <path d="M381 124V236M493 124V236" />
          </g>
        </>
      );
    case "PazarPilot":
      return (
        <>
          <path d="M24 240H510V284H24Z" fill="#132232" />
          {seq(12).map((i) => (
            <g key={i} transform={`translate(${48 + i * 40} 262)`}>
              <circle r="14" />
              <path className="orbit" d="M-13 0H13M0 -13V13" />
            </g>
          ))}
          <path d="M354 235V50H459V235" strokeWidth="7" />
          <g className="belt">
            <path d="M44 145L108 110 172 145V205L108 240 44 205Z" fill="#71472e" stroke="#ffd19e" />
            <path d="M44 145L108 180 172 145M108 180V240M75 128L140 162V189" />
          </g>
          <path d="M365 84H448" stroke="#fd856f" className="scanner" />
        </>
      );
    case "PlusEmlak":
      return (
        <>
          <rect x="52" y="42" width="436" height="274" fill="#435e76" />
          <circle cx="371" cy="111" r="44" fill="#ffd7a3" stroke="none" />
          <path d="M52 316V259L488 224V316Z" fill="#152731" />
          <path d="M143 275V152L252 88 395 157V275Z" fill="#d5ddcf" />
          <path d="M253 88V275H395V157Z" fill="#6a7981" />
          <path d="M171 274V188H222V274M277 170H365V227H277Z" fill="#17344a" />
          <path
            d="M88 115V73H130M410 73H452V115M88 245V287H130M410 287H452V245"
            stroke="white"
            strokeWidth="4"
            className="crop"
          />
        </>
      );
    case "CVForge":
      return (
        <>
          <g className="rise">
            <path d="M155 30H335L390 85V330H155Z" fill="#e1ecf5" />
            <path d="M335 30V85H390" fill="#75bbec" />
            <circle cx="210" cy="88" r="25" fill="#264761" />
            {seq(8).map((i) => (
              <path
                key={i}
                d={`M185 ${145 + i * 21}h${i % 3 ? 159 : 98}`}
                stroke={i % 3 ? "#8da0af" : "#26354d"}
                strokeWidth="7"
                className="ink"
              />
            ))}
          </g>
          <g transform="rotate(-12 374 251)" stroke="#ff6c74">
            <rect x="321" y="219" width="111" height="62" fill="#371921" />
            <text x="376" y="256" fill="#ffb5a5">
              PDF
            </text>
          </g>
        </>
      );
    case "data-stock":
      return (
        <>
          <g transform="rotate(-9 270 180)">
            <path d="M45 178L166 65H477V295H166Z" fill="#e9ddbb" stroke="none" />
            <circle cx="116" cy="180" r="16" fill="#0b1628" />
            {seq(43).map((i) => (
              <path
                key={i}
                stroke="#252222"
                strokeWidth={1 + ((i * 7) % 5)}
                d={`M${179 + i * 6} 104V228`}
              />
            ))}
            <text x="305" y="266" fill="#211915">
              BASE + CAMPAIGN
            </text>
            <path d="M156 103H455" className="scanner" stroke="#fd4141" strokeWidth="5" />
          </g>
        </>
      );
  }
}
export function ProjectVisual({ name, step }: { name: string; step: number }) {
  return (
    <svg
      key={name + step}
      className="scene"
      viewBox="0 0 540 360"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {art(name, step)}
    </svg>
  );
}
