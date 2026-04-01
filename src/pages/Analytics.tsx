import { AppLayout } from "@/components/layout/AppLayout";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from "recharts";

const domainData = [
  { name: "Threats", score: 65, fill: "hsl(152 76% 52%)" },
  { name: "Architecture", score: 42, fill: "hsl(199 89% 48%)" },
  { name: "Operations", score: 78, fill: "hsl(265 70% 60%)" },
  { name: "Governance", score: 30, fill: "hsl(25 95% 53%)" },
  { name: "General", score: 55, fill: "hsl(152 76% 52%)" },
];

const weeklyData = [
  { day: "Mon", correct: 12, incorrect: 4 },
  { day: "Tue", correct: 8, incorrect: 6 },
  { day: "Wed", correct: 15, incorrect: 3 },
  { day: "Thu", correct: 10, incorrect: 5 },
  { day: "Fri", correct: 18, incorrect: 2 },
  { day: "Sat", correct: 6, incorrect: 8 },
  { day: "Sun", correct: 14, incorrect: 4 },
];

const difficultyData = [
  { name: "Easy", value: 45, color: "hsl(152 76% 52%)" },
  { name: "Medium", value: 35, color: "hsl(38 92% 50%)" },
  { name: "Hard", value: 20, color: "hsl(0 72% 51%)" },
];

export default function Analytics() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-1">Performance Analytics</h2>
          <p className="text-sm text-muted-foreground">Track your progress across all domains</p>
        </div>

        {/* Readiness score */}
        <div className="glass rounded-2xl p-6 sm:p-8 text-center">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">Exam Readiness Score</p>
          <div className="text-5xl font-bold font-mono text-primary glow-text">62%</div>
          <p className="text-sm text-muted-foreground mt-2">Target: 85% for confident exam readiness</p>
          <div className="w-full max-w-md mx-auto mt-4 h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all" style={{ width: "62%" }} />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* Domain scores */}
          <div className="glass rounded-xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Score by Domain</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={domainData}>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(215 12% 52%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215 12% 52%)" }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 14% 18%)", borderRadius: "8px", fontSize: "12px" }}
                  labelStyle={{ color: "hsl(210 20% 92%)" }}
                />
                <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                  {domainData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Weekly trend */}
          <div className="glass rounded-xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Weekly Performance</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 14% 18%)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(215 12% 52%)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215 12% 52%)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 14% 18%)", borderRadius: "8px", fontSize: "12px" }}
                />
                <Line type="monotone" dataKey="correct" stroke="hsl(152 76% 52%)" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="incorrect" stroke="hsl(0 72% 51%)" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Difficulty distribution */}
          <div className="glass rounded-xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Questions by Difficulty</h3>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={difficultyData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={4}>
                  {difficultyData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 14% 18%)", borderRadius: "8px", fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {difficultyData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                  <span className="text-[11px] text-muted-foreground">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Study time */}
          <div className="glass rounded-xl p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Study Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Total Questions", value: "148", change: "+23 this week" },
                { label: "Study Sessions", value: "34", change: "5 this week" },
                { label: "Avg. Score", value: "72%", change: "+4% vs last week" },
                { label: "Best Domain", value: "Operations", change: "78% accuracy" },
              ].map((stat) => (
                <div key={stat.label} className="p-3 rounded-lg bg-secondary/50">
                  <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                  <p className="text-lg font-bold font-mono text-foreground">{stat.value}</p>
                  <p className="text-[10px] text-primary">{stat.change}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
