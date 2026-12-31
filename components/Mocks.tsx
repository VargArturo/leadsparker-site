import { campaignRows, dealRows, weeklyLeads } from "@/content/caseStudies";

function Frame({ title, source, children }: { title: string; source: string; children: React.ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-24px_rgb(22_49_174/0.55)]">
      <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3.5">
        <span className="text-[15px] font-semibold">{title}</span>
        <span className="text-xs text-muted">{source}</span>
      </div>
      {children}
    </figure>
  );
}

export function CampaignMock() {
  return (
    <Frame title="Data behind LinkedIn campaign" source="Matter of Fact Software">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[25rem] text-left text-sm">
          <thead className="text-xs text-muted">
            <tr className="border-b border-rule">
              <th className="px-5 py-2.5 font-medium">Campaign</th>
              <th className="px-3 py-2.5 text-right font-medium">Sent</th>
              <th className="px-3 py-2.5 text-right font-medium">Connect</th>
              <th className="px-3 py-2.5 text-right font-medium">Reply</th>
              <th className="px-5 py-2.5 text-right font-medium">Booked</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule tabular-nums">
            {campaignRows.map((row) => (
              <tr key={row.campaign}>
                <td className="px-5 py-2.5 font-medium">{row.campaign}</td>
                <td className="px-3 py-2.5 text-right">{row.sent.toLocaleString("en-GB")}</td>
                <td className="px-3 py-2.5 text-right">{row.connection}</td>
                <td className="px-3 py-2.5 text-right">{row.reply}</td>
                <td className="px-5 py-2.5 text-right font-semibold text-leaf">{row.booked}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

export function DealsMock() {
  return (
    <Frame title="Jared's CRM, active deals section" source="KRAIN.AI">
      <ul className="divide-y divide-rule">
        {dealRows.map((row, i) => (
          <li key={i} className="flex items-center justify-between gap-4 px-5 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{row.stage}</p>
              <p className="text-xs text-muted">
                Source: <span className={row.source === "LeadSparker" ? "font-semibold text-royal" : ""}>{row.source}</span>
              </p>
            </div>
            <span className="text-xl font-semibold tabular-nums ">{row.amount}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function GrowthMock() {
  const w = 480;
  const h = 210;
  const pad = 12;
  const max = Math.max(...weeklyLeads);
  const pts = weeklyLeads.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (weeklyLeads.length - 1);
    const y = h - pad - (v / max) * (h - pad * 2);
    return [Math.round(x * 10) / 10, Math.round(y * 10) / 10] as const;
  });
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const last = pts[pts.length - 1];

  return (
    <Frame title="Interested leads and deals per week" source="Bridgepointe">
      <div className="p-5">
        <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label="Weekly interested leads and closed deals rising from 3 to 11 over 16 weeks, peaking at 12">
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={pad} x2={w - pad} y1={pad + f * (h - pad * 2)} y2={pad + f * (h - pad * 2)} stroke="#e3e1d9" />
          ))}
          <path d={line} fill="none" stroke="#2b50ee" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={last[0]} cy={last[1]} r="6" fill="#ffd02b" stroke="#0b0b0c" strokeWidth="2" />
        </svg>
        <div className="mt-2 flex justify-between text-xs text-muted">
          <span>Week 1</span>
          <span>Week 16</span>
        </div>
      </div>
    </Frame>
  );
}
