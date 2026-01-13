import React, { useState } from 'react';
import { Calculator, Info, AlertCircle, CheckCircle2, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import ResultsTable from './ResultsTable';
import VisualizationCharts from './VisualizationCharts';
import FormulaExplanation from './FormulaExplanation';
import { calculateMM2Queue } from '../utils/queueCalculations';
import { toast } from 'sonner';

export default function QueueSimulator() {
  const [inputs, setInputs] = useState({
    interArrivalTime: '',
    serviceTime: ''
  });
  
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }));
    setError(null);
  };

  const handleCalculate = () => {
    const interArrival = parseFloat(inputs.interArrivalTime);
    const service = parseFloat(inputs.serviceTime);

    // Validasi input
    if (isNaN(interArrival) || interArrival <= 0) {
      setError('Waktu antar kedatangan harus berupa angka positif');
      toast.error('Input tidak valid', {
        description: 'Periksa kembali nilai yang Anda masukkan'
      });
      return;
    }

    if (isNaN(service) || service <= 0) {
      setError('Waktu pelayanan harus berupa angka positif');
      toast.error('Input tidak valid', {
        description: 'Periksa kembali nilai yang Anda masukkan'
      });
      return;
    }

    try {
      const calculationResults = calculateMM2Queue(interArrival, service);
      
      if (!calculationResults.isStable) {
        setError('Sistem tidak stabil! Utilisasi (ρ) ≥ 1. Sistem akan mengalami antrian tak terbatas.');
        toast.error('Sistem Tidak Stabil', {
          description: 'Tingkatkan kecepatan pelayanan atau kurangi laju kedatangan'
        });
      } else {
        toast.success('Perhitungan Berhasil', {
          description: 'Sistem antrian M/M/2 telah dihitung'
        });
      }
      
      setResults(calculationResults);
    } catch (err) {
      setError('Terjadi kesalahan dalam perhitungan');
      toast.error('Kesalahan Perhitungan', {
        description: err.message
      });
    }
  };

  const handleReset = () => {
    setInputs({ interArrivalTime: '', serviceTime: '' });
    setResults(null);
    setError(null);
    toast.info('Form direset', {
      description: 'Semua data telah dihapus'
    });
  };

  const handleExample = () => {
    setInputs({ interArrivalTime: '10', serviceTime: '8' });
    setError(null);
    toast.info('Contoh Dimuat', {
      description: 'Data contoh telah diisi'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Header */}
      <header className="bg-primary border-b border-primary-light shadow-md">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-primary-foreground/10 p-3 rounded-lg">
              <Calculator className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-primary-foreground">
                Simulasi Sistem Antrian M/M/2
              </h1>
              <p className="text-primary-foreground/80 text-sm sm:text-base">
                Kalkulator Teori Antrian dengan Dua Pelayan
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Info Banner */}
        <Alert className="mb-6 border-accent animate-fade-in" style={{ backgroundColor: 'hsl(var(--accent-light) / 0.3)' }}>
          <Info className="h-5 w-5 text-accent" />
          <AlertDescription className="text-foreground">
            <strong>Model M/M/2:</strong> Sistem antrian dengan pola kedatangan Poisson (M), 
            waktu pelayanan eksponensial (M), dan 2 server pelayan paralel.
          </AlertDescription>
        </Alert>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <Card className="academic-card animate-slide-in">
              <CardHeader className="bg-secondary/50 border-b">
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" />
                  Parameter Input
                </CardTitle>
                <CardDescription>
                  Masukkan nilai parameter sistem antrian
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {/* Waktu Antar Kedatangan */}
                <div className="space-y-2">
                  <Label htmlFor="interArrival" className="text-sm font-semibold">
                    Waktu Antar Kedatangan Rata-rata
                  </Label>
                  <div className="relative">
                    <Input
                      id="interArrival"
                      type="number"
                      step="0.01"
                      min="0.01"
                      placeholder="Contoh: 10"
                      value={inputs.interArrivalTime}
                      onChange={(e) => handleInputChange('interArrivalTime', e.target.value)}
                      className="pr-16"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      menit
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Rata-rata waktu antara kedatangan pelanggan
                  </p>
                </div>

                {/* Waktu Pelayanan */}
                <div className="space-y-2">
                  <Label htmlFor="serviceTime" className="text-sm font-semibold">
                    Waktu Pelayanan Rata-rata per Pelayan
                  </Label>
                  <div className="relative">
                    <Input
                      id="serviceTime"
                      type="number"
                      step="0.01"
                      min="0.01"
                      placeholder="Contoh: 8"
                      value={inputs.serviceTime}
                      onChange={(e) => handleInputChange('serviceTime', e.target.value)}
                      className="pr-16"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      menit
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Rata-rata waktu pelayanan satu pelanggan
                  </p>
                </div>

                {/* Error Display */}
                {error && (
                  <Alert variant="destructive" className="animate-fade-in">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* Action Buttons */}
                <div className="space-y-3 pt-4">
                  <Button 
                    onClick={handleCalculate} 
                    className="w-full bg-accent hover:bg-accent/90"
                    size="lg"
                  >
                    <Calculator className="w-4 h-4 mr-2" />
                    Hitung
                  </Button>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      onClick={handleExample} 
                      variant="outline"
                      size="sm"
                    >
                      Contoh
                    </Button>
                    <Button 
                      onClick={handleReset} 
                      variant="outline"
                      size="sm"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Formula Explanation */}
            <div className="mt-6">
              <FormulaExplanation />
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {results ? (
              <div className="space-y-6 animate-fade-in">
                {/* Status Alert */}
                {results.isStable ? (
                  <Alert className="border-success bg-success/5">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    <AlertDescription className="text-foreground">
                      <strong className="text-success">Sistem Stabil!</strong> Utilisasi sistem (ρ = {results.rho.toFixed(4)}) {'<'} 1. 
                      Sistem dapat beroperasi dengan baik.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Alert variant="destructive">
                    <AlertCircle className="h-5 w-5" />
                    <AlertDescription>
                      <strong>Sistem Tidak Stabil!</strong> Utilisasi sistem (ρ = {results.rho.toFixed(4)}) ≥ 1. 
                      Antrian akan tumbuh tak terbatas.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Tabs for Results */}
                <Tabs defaultValue="results" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-secondary">
                    <TabsTrigger value="results" className="data-[state=active]:bg-card">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Hasil Perhitungan
                    </TabsTrigger>
                    <TabsTrigger value="visualization" className="data-[state=active]:bg-card">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Visualisasi
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="results" className="mt-6">
                    <ResultsTable results={results} inputs={inputs} />
                  </TabsContent>
                  
                  <TabsContent value="visualization" className="mt-6">
                    <VisualizationCharts results={results} />
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <Card className="academic-card">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="bg-secondary p-6 rounded-full mb-4">
                    <Calculator className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Belum Ada Hasil</h3>
                  <p className="text-muted-foreground max-w-md">
                    Masukkan parameter sistem antrian dan klik tombol "Hitung" untuk melihat hasil simulasi.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            Aplikasi Simulasi Teori Antrian M/M/2 • Untuk Pembelajaran Mahasiswa Informatika
          </p>
        </div>
      </footer>
    </div>
  );
}