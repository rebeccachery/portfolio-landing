type Bar = {
  id: string;
  name: string;
  sub: string;
  wer: number;
  ciLow?: number;
  ciHigh?: number;
  status: "evaluated" | "excluded";
  note?: string;
  badge?: string;
};

const bars: Bar[] = [
  {
    id: "phatjmo",
    name: "medium-hat",
    sub: "phatjmo",
    wer: 0.1,
    status: "excluded",
    note: "trained on test corpus",
  },
  {
    id: "oswald",
    name: "Oswald-ASR",
    sub: "jsbeaudry",
    wer: 4.6,
    status: "excluded",
    note: "trained on test corpus",
  },
  {
    id: "mms",
    name: "mms-1b-all",
    sub: "facebook",
    wer: 15.5,
    ciLow: 14.0,
    ciHigh: 17.5,
    status: "evaluated",
    note: "CC-BY-NC — non-commercial",
    badge: "non-commercial",
  },
  {
    id: "whisper-turbo",
    name: "large-v3-turbo",
    sub: "openai",
    wer: 51.8,
    ciLow: 49.1,
    ciHigh: 55.1,
    status: "evaluated",
    note: "MIT",
  },
  {
    id: "whisper-large",
    name: "large-v3",
    sub: "openai",
    wer: 52.1,
    ciLow: 50.3,
    ciHigh: 53.7,
    status: "evaluated",
    note: "Apache-2.0",
  },
  {
    id: "whisper-small",
    name: "small",
    sub: "openai",
    wer: 86.1,
    ciLow: 82.6,
    ciHigh: 90.4,
    status: "evaluated",
    note: "Apache-2.0",
  },
  {
    id: "whisper-tiny",
    name: "tiny",
    sub: "openai",
    wer: 112.0,
    ciLow: 105.2,
    ciHigh: 120.3,
    status: "evaluated",
    note: "Apache-2.0",
  },
];

const W = 920;
const H = 440;
const PAD_LEFT = 54;
const PAD_RIGHT = 20;
const PAD_TOP = 56;
const BASELINE = 290;
const Y_MAX = 130;
const GRIDLINES = [0, 20, 40, 60, 80, 100, 120];

const BAR_W = 76;
const GAP = 30;
const GROUP_GAP = 52;

function yFor(value: number) {
  return BASELINE - (value / Y_MAX) * (BASELINE - PAD_TOP);
}

let cursor = PAD_LEFT + 10;
const positions = bars.map((bar, i) => {
  if (i > 0 && bars[i - 1].status !== bar.status) cursor += GROUP_GAP - GAP;
  const x = cursor;
  cursor += BAR_W + GAP;
  return { ...bar, x };
});

export function BenchmarkChart() {
  return (
    <figure className="wer-chart">
      <div className="wer-chart-legend">
        <span className="wer-legend-item">
          <span className="wer-swatch wer-swatch-evaluated" />
          Evaluated (fair, held-out)
        </span>
        <span className="wer-legend-item">
          <span className="wer-swatch wer-swatch-excluded" />
          Excluded — trained on test data
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Word error rate by ASR model on 680 held-out Haitian Creole clips, with 95% confidence intervals. Two models are flagged and excluded for having trained on the test corpus.">
        <title>Haitian Creole ASR benchmark — word error rate by model</title>
        <defs>
          <pattern id="wer-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="var(--bg-muted)" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="var(--border-strong)" strokeWidth="2" />
          </pattern>
        </defs>

        {GRIDLINES.map((g) => (
          <g key={g}>
            <line
              x1={PAD_LEFT}
              x2={W - PAD_RIGHT}
              y1={yFor(g)}
              y2={yFor(g)}
              className="wer-gridline"
            />
            <text x={PAD_LEFT - 10} y={yFor(g) + 4} className="wer-axis-label" textAnchor="end">
              {g}
            </text>
          </g>
        ))}

        <line
          x1={positions[1].x + BAR_W + (GROUP_GAP - GAP) / 2}
          x2={positions[1].x + BAR_W + (GROUP_GAP - GAP) / 2}
          y1={PAD_TOP - 16}
          y2={BASELINE + 44}
          className="wer-divider"
        />

        {positions.map((bar) => {
          const barH = BASELINE - yFor(bar.wer);
          const cx = bar.x + BAR_W / 2;
          const excluded = bar.status === "excluded";
          const topValue = bar.ciHigh ?? bar.wer;
          const labelY = yFor(topValue) - 12;
          return (
            <g key={bar.id}>
              <rect
                x={bar.x}
                y={yFor(bar.wer)}
                width={BAR_W}
                height={Math.max(barH, 2)}
                rx="4"
                className={excluded ? "wer-bar wer-bar-excluded" : bar.id === "mms" ? "wer-bar wer-bar-winner" : "wer-bar"}
                fill={excluded ? "url(#wer-hatch)" : undefined}
              >
                <title>
                  {bar.sub}/{bar.name}: {bar.wer}% WER
                  {bar.ciLow !== undefined ? ` [${bar.ciLow}, ${bar.ciHigh}]` : ""} — {bar.note}
                </title>
              </rect>

              {bar.ciLow !== undefined && bar.ciHigh !== undefined && (
                <g className="wer-whisker">
                  <line x1={cx} x2={cx} y1={yFor(bar.ciHigh)} y2={yFor(bar.ciLow)} />
                  <line x1={cx - 7} x2={cx + 7} y1={yFor(bar.ciHigh)} y2={yFor(bar.ciHigh)} />
                  <line x1={cx - 7} x2={cx + 7} y1={yFor(bar.ciLow)} y2={yFor(bar.ciLow)} />
                </g>
              )}

              <text x={cx} y={excluded ? yFor(bar.wer) - 24 : labelY} textAnchor="middle" className="wer-value-label">
                {bar.wer}%
              </text>

              {excluded && (
                <text x={cx} y={yFor(bar.wer) - 40} textAnchor="middle" className="wer-excluded-mark">
                  ✕ seen test data
                </text>
              )}

              {bar.badge && (
                <text x={cx} y={labelY - 16} textAnchor="middle" className="wer-badge">
                  {bar.badge}
                </text>
              )}

              <text x={cx} y={BASELINE + 20} textAnchor="middle" className="wer-tick-sub">
                {bar.sub}
              </text>
              <text
                x={cx - 4}
                y={BASELINE + 34}
                textAnchor="end"
                className="wer-tick-name"
                transform={`rotate(-35 ${cx - 4} ${BASELINE + 34})`}
              >
                {bar.name}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        Word error rate (WER) on 680 held-out Haitian Creole clips — lower is better. 95% CIs from a
        speaker-level bootstrap. Two models scored near-zero because they'd been trained on the same
        test corpus; a reviewer caught this by checking model cards, not by trusting the leaderboard.
      </figcaption>
      <details className="wer-table-details">
        <summary>View full results table</summary>
        <div className="wer-table-wrap">
          <table className="wer-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Params</th>
                <th>License</th>
                <th>WER % [95% CI]</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>facebook/mms-1b-all</td>
                <td>965M</td>
                <td>CC-BY-NC 4.0 (non-commercial)</td>
                <td>15.5 [14.0, 17.5]</td>
              </tr>
              <tr>
                <td>openai/whisper-large-v3-turbo</td>
                <td>809M</td>
                <td>MIT</td>
                <td>51.8 [49.1, 55.1]</td>
              </tr>
              <tr>
                <td>openai/whisper-large-v3</td>
                <td>1.54B</td>
                <td>Apache-2.0</td>
                <td>52.1 [50.3, 53.7]</td>
              </tr>
              <tr>
                <td>openai/whisper-small</td>
                <td>242M</td>
                <td>Apache-2.0</td>
                <td>86.1 [82.6, 90.4]</td>
              </tr>
              <tr>
                <td>openai/whisper-tiny</td>
                <td>38M</td>
                <td>Apache-2.0</td>
                <td>112.0 [105.2, 120.3]</td>
              </tr>
              <tr className="wer-table-excluded">
                <td>phatjmo/whisper-medium-hat</td>
                <td>764M</td>
                <td>—</td>
                <td>0.1 — excluded, trained on test corpus</td>
              </tr>
              <tr className="wer-table-excluded">
                <td>jsbeaudry/Oswald-ASR-0.6-V2</td>
                <td>0.6B</td>
                <td>—</td>
                <td>4.6 — excluded, trained on test corpus</td>
              </tr>
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
