import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Custom colors matching our academic theme
const COLORS = {
  primary: 'hsl(215, 60%, 45%)',
  secondary: 'hsl(205, 80%, 48%)',
  accent: 'hsl(195, 70%, 50%)',
  success: 'hsl(142, 76%, 36%)',
  warning: 'hsl(38, 92%, 50%)'
};

export default function VisualizationCharts({ results }) {
  // Data untuk Bar Chart - Perbandingan Metrik Waktu
  const timeMetricsData = [
    {
      name: 'Wq (Tunggu di Antrian)',
      value: parseFloat(results.wq.toFixed(4)),
      fullName: 'Waktu Tunggu dalam Antrian'
    },
    {
      name: 'W (Total di Sistem)',
      value: parseFloat(results.w.toFixed(4)),
      fullName: 'Waktu Total dalam Sistem'
    },
    {
      name: 'Waktu Pelayanan',
      value: parseFloat((results.w - results.wq).toFixed(4)),
      fullName: 'Waktu Pelayanan'
    }
  ];

  // Data untuk Bar Chart - Perbandingan Jumlah Pelanggan
  const customerMetricsData = [
    {
      name: 'Lq (Dalam Antrian)',
      value: parseFloat(results.lq.toFixed(4)),
      fullName: 'Pelanggan dalam Antrian'
    },
    {
      name: 'L (Total di Sistem)',
      value: parseFloat(results.l.toFixed(4)),
      fullName: 'Total Pelanggan dalam Sistem'
    },
    {
      name: 'Sedang Dilayani',
      value: parseFloat((results.l - results.lq).toFixed(4)),
      fullName: 'Pelanggan Sedang Dilayani'
    }
  ];

  // Data untuk Pie Chart - Utilisasi vs Kapasitas Idle
  const utilizationData = [
    { name: 'Utilisasi (ρ)', value: parseFloat((results.rho * 100).toFixed(2)) },
    { name: 'Kapasitas Idle', value: parseFloat(((1 - results.rho) * 100).toFixed(2)) }
  ];

  // Data untuk Line Chart - Probabilitas Status Sistem
  const probabilityData = [
    { state: '0 (Sistem Kosong)', probability: parseFloat((results.p0 * 100).toFixed(2)) },
    { state: '1 (1 Pelanggan)', probability: parseFloat(((results.p0 * results.lambda / results.mu) * 100).toFixed(2)) },
    { state: '2 (2 Pelanggan)', probability: parseFloat(((results.p0 * Math.pow(results.lambda / results.mu, 2) / 2) * 100).toFixed(2)) }
  ];

  // Custom Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg shadow-lg p-3">
          <p className="font-semibold text-sm mb-1">{label}</p>
          <p className="text-sm text-accent font-mono">
            {payload[0].name}: {payload[0].value.toFixed(4)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Time Metrics Chart */}
      <Card className="academic-card">
        <CardHeader className="bg-secondary/50 border-b">
          <CardTitle className="text-lg">Perbandingan Metrik Waktu</CardTitle>
          <CardDescription>Visualisasi waktu tunggu dan pelayanan (dalam menit)</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeMetricsData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(var(--foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--foreground))"
                style={{ fontSize: '12px' }}
                label={{ value: 'Waktu (menit)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar 
                dataKey="value" 
                fill={COLORS.primary} 
                name="Waktu (menit)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Customer Metrics Chart */}
      <Card className="academic-card">
        <CardHeader className="bg-secondary/50 border-b">
          <CardTitle className="text-lg">Perbandingan Jumlah Pelanggan</CardTitle>
          <CardDescription>Visualisasi distribusi pelanggan dalam sistem</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={customerMetricsData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(var(--foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(var(--foreground))"
                style={{ fontSize: '12px' }}
                label={{ value: 'Jumlah Pelanggan', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar 
                dataKey="value" 
                fill={COLORS.secondary} 
                name="Jumlah Pelanggan"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Utilization Pie Chart */}
        <Card className="academic-card">
          <CardHeader className="bg-secondary/50 border-b">
            <CardTitle className="text-lg">Utilisasi Sistem</CardTitle>
            <CardDescription>Persentase penggunaan kapasitas pelayanan</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={utilizationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  <Cell fill={COLORS.primary} />
                  <Cell fill={COLORS.accent} />
                </Pie>
                <Tooltip 
                  formatter={(value) => `${value}%`}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.primary }}></div>
                  <span>Utilisasi (ρ)</span>
                </div>
                <span className="font-semibold">{utilizationData[0].value}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.accent }}></div>
                  <span>Kapasitas Idle</span>
                </div>
                <span className="font-semibold">{utilizationData[1].value}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Probability Distribution */}
        <Card className="academic-card">
          <CardHeader className="bg-secondary/50 border-b">
            <CardTitle className="text-lg">Distribusi Probabilitas</CardTitle>
            <CardDescription>Probabilitas jumlah pelanggan dalam sistem</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={probabilityData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="state" 
                  stroke="hsl(var(--foreground))"
                  style={{ fontSize: '11px' }}
                />
                <YAxis 
                  stroke="hsl(var(--foreground))"
                  style={{ fontSize: '12px' }}
                  label={{ value: 'Probabilitas (%)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
                />
                <Tooltip 
                  formatter={(value) => `${value}%`}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem',
                    fontSize: '12px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="probability" 
                  stroke={COLORS.secondary} 
                  strokeWidth={3}
                  dot={{ fill: COLORS.secondary, r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Key Insights */}
      <Card className="academic-card border-accent/50 bg-accent-light/10">
        <CardHeader>
          <CardTitle className="text-lg text-accent">Interpretasi Grafik</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">📊 Metrik Waktu:</h4>
              <p className="text-muted-foreground">
                Grafik menunjukkan perbandingan waktu tunggu dalam antrian (Wq) dengan total waktu 
                dalam sistem (W). Selisihnya adalah waktu pelayanan aktual.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">👥 Jumlah Pelanggan:</h4>
              <p className="text-muted-foreground">
                Visualisasi distribusi pelanggan: yang sedang menunggu (Lq), yang sedang dilayani, 
                dan total dalam sistem (L).
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">⚙️ Utilisasi:</h4>
              <p className="text-muted-foreground">
                Diagram pie menampilkan persentase kesibukan sistem. Utilisasi tinggi (mendekati 100%) 
                menandakan sistem hampir jenuh.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">📈 Probabilitas:</h4>
              <p className="text-muted-foreground">
                Grafik garis menunjukkan kemungkinan sistem berada dalam berbagai kondisi (kosong, 1 pelanggan, 2 pelanggan).
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}