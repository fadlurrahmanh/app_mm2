import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';

export default function ResultsTable({ results, inputs }) {
  const parametersData = [
    {
      parameter: 'Laju Kedatangan (λ)',
      symbol: 'λ',
      value: results.lambda.toFixed(4),
      unit: 'pelanggan/menit',
      formula: '1 / waktu antar kedatangan',
      calculation: `1 / ${inputs.interArrivalTime}`
    },
    {
      parameter: 'Laju Pelayanan per Pelayan (μ)',
      symbol: 'μ',
      value: results.mu.toFixed(4),
      unit: 'pelanggan/menit',
      formula: '1 / waktu pelayanan',
      calculation: `1 / ${inputs.serviceTime}`
    },
    {
      parameter: 'Utilisasi Sistem (ρ)',
      symbol: 'ρ',
      value: results.rho.toFixed(4),
      unit: '',
      formula: 'λ / (2μ)',
      calculation: `${results.lambda.toFixed(4)} / (2 × ${results.mu.toFixed(4)})`
    }
  ];

  const performanceData = [
    {
      metric: 'Probabilitas Sistem Kosong (P₀)',
      symbol: 'P₀',
      value: results.p0.toFixed(6),
      unit: '',
      description: 'Probabilitas tidak ada pelanggan dalam sistem'
    },
    {
      metric: 'Jumlah Rata-rata Pelanggan dalam Antrian (Lq)',
      symbol: 'Lq',
      value: results.lq.toFixed(4),
      unit: 'pelanggan',
      description: 'Rata-rata pelanggan menunggu dalam antrian'
    },
    {
      metric: 'Jumlah Rata-rata Pelanggan dalam Sistem (L)',
      symbol: 'L',
      value: results.l.toFixed(4),
      unit: 'pelanggan',
      description: 'Rata-rata total pelanggan (antri + dilayani)'
    },
    {
      metric: 'Waktu Tunggu Rata-rata dalam Antrian (Wq)',
      symbol: 'Wq',
      value: results.wq.toFixed(4),
      unit: 'menit',
      description: 'Rata-rata waktu menunggu sebelum dilayani'
    },
    {
      metric: 'Waktu Rata-rata dalam Sistem (W)',
      symbol: 'W',
      value: results.w.toFixed(4),
      unit: 'menit',
      description: 'Rata-rata waktu total (tunggu + pelayanan)'
    }
  ];

  return (
    <div className="space-y-6">
      {/* System Parameters Card */}
      <Card className="academic-card">
        <CardHeader className="bg-secondary/50 border-b">
          <CardTitle className="text-lg">Parameter Sistem</CardTitle>
          <CardDescription>Nilai dasar dari sistem antrian M/M/2</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Parameter</TableHead>
                  <TableHead className="font-semibold text-center">Simbol</TableHead>
                  <TableHead className="font-semibold text-right">Nilai</TableHead>
                  <TableHead className="font-semibold">Satuan</TableHead>
                  <TableHead className="font-semibold hidden md:table-cell">Perhitungan</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parametersData.map((item, index) => (
                  <TableRow key={index} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium">{item.parameter}</TableCell>
                    <TableCell className="text-center">
                      <code className="formula-text">{item.symbol}</code>
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold text-primary">
                      {item.value}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.unit}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <code className="text-xs text-muted-foreground">{item.calculation}</code>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Measures Card */}
      <Card className="academic-card">
        <CardHeader className="bg-secondary/50 border-b">
          <CardTitle className="text-lg">Ukuran Kinerja Sistem</CardTitle>
          <CardDescription>Hasil perhitungan performa antrian M/M/2</CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Metrik Kinerja</TableHead>
                  <TableHead className="font-semibold text-center">Simbol</TableHead>
                  <TableHead className="font-semibold text-right">Nilai</TableHead>
                  <TableHead className="font-semibold">Satuan</TableHead>
                  <TableHead className="font-semibold hidden lg:table-cell">Keterangan</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {performanceData.map((item, index) => (
                  <TableRow key={index} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium">{item.metric}</TableCell>
                    <TableCell className="text-center">
                      <code className="formula-text">{item.symbol}</code>
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold text-accent">
                      {item.value}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{item.unit}</TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                      {item.description}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Summary Card */}
      <Card className="academic-card border-accent/50 bg-accent-light/10">
        <CardHeader>
          <CardTitle className="text-lg text-accent">Ringkasan Kesimpulan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="result-highlight">
              <p className="font-semibold mb-1">Status Sistem:</p>
              <p className="text-sm">
                Sistem {results.isStable ? (
                  <Badge variant="outline" className="bg-success/10 text-success border-success">
                    STABIL
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive">
                    TIDAK STABIL
                  </Badge>
                )} dengan utilisasi <strong>{(results.rho * 100).toFixed(2)}%</strong>.
              </p>
            </div>
            
            <div className="result-highlight">
              <p className="font-semibold mb-1">Interpretasi Waktu:</p>
              <p className="text-sm">
                Rata-rata pelanggan menunggu <strong>{results.wq.toFixed(2)} menit</strong> dalam antrian, 
                dan total waktu dalam sistem (termasuk pelayanan) adalah <strong>{results.w.toFixed(2)} menit</strong>.
              </p>
            </div>
            
            <div className="result-highlight">
              <p className="font-semibold mb-1">Interpretasi Antrian:</p>
              <p className="text-sm">
                Terdapat rata-rata <strong>{results.lq.toFixed(2)} pelanggan</strong> yang menunggu dalam antrian, 
                dan <strong>{results.l.toFixed(2)} pelanggan</strong> total dalam sistem.
              </p>
            </div>
            
            {!results.isStable && (
              <div className="bg-destructive/10 border-l-4 border-destructive p-4 rounded-r-md">
                <p className="font-semibold text-destructive mb-1">⚠️ Peringatan:</p>
                <p className="text-sm text-foreground">
                  Sistem tidak stabil karena ρ ≥ 1. Pertimbangkan untuk menambah pelayan, 
                  meningkatkan kecepatan pelayanan, atau mengurangi laju kedatangan.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}