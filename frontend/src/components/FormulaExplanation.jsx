import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { BookOpen } from 'lucide-react';

export default function FormulaExplanation() {
  return (
    <Card className="academic-card">
      <CardHeader className="bg-secondary/50 border-b">
        <CardTitle className="text-base flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          Rumus & Penjelasan
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="basic">
            <AccordionTrigger className="text-sm font-semibold">
              Parameter Dasar
            </AccordionTrigger>
            <AccordionContent className="text-sm space-y-2 text-muted-foreground">
              <div>
                <code className="formula-text">λ = 1 / waktu antar kedatangan</code>
                <p className="mt-1">Laju kedatangan pelanggan per satuan waktu</p>
              </div>
              <div>
                <code className="formula-text">μ = 1 / waktu pelayanan</code>
                <p className="mt-1">Laju pelayanan per pelayan per satuan waktu</p>
              </div>
              <div>
                <code className="formula-text">ρ = λ / (c × μ)</code>
                <p className="mt-1">Utilisasi sistem (c = 2 untuk M/M/2)</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="probability">
            <AccordionTrigger className="text-sm font-semibold">
              Probabilitas P₀
            </AccordionTrigger>
            <AccordionContent className="text-sm space-y-2 text-muted-foreground">
              <div>
                <code className="formula-text text-xs">
                  P₀ = 1 / [Σ(λ/μ)ⁿ/n! + (λ/μ)ᶜ/(c!(1-ρ))]
                </code>
                <p className="mt-1">Probabilitas sistem kosong (tidak ada pelanggan)</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="queue">
            <AccordionTrigger className="text-sm font-semibold">
              Metrik Antrian
            </AccordionTrigger>
            <AccordionContent className="text-sm space-y-2 text-muted-foreground">
              <div>
                <code className="formula-text">Lq = P₀ × (λ/μ)ᶜ × ρ / [c! × (1-ρ)²]</code>
                <p className="mt-1">Jumlah rata-rata pelanggan dalam antrian</p>
              </div>
              <div>
                <code className="formula-text">L = Lq + λ/μ</code>
                <p className="mt-1">Jumlah rata-rata pelanggan dalam sistem</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="time">
            <AccordionTrigger className="text-sm font-semibold">
              Metrik Waktu
            </AccordionTrigger>
            <AccordionContent className="text-sm space-y-2 text-muted-foreground">
              <div>
                <code className="formula-text">Wq = Lq / λ</code>
                <p className="mt-1">Waktu tunggu rata-rata dalam antrian (Hukum Little)</p>
              </div>
              <div>
                <code className="formula-text">W = Wq + 1/μ</code>
                <p className="mt-1">Waktu rata-rata total dalam sistem</p>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="stability">
            <AccordionTrigger className="text-sm font-semibold">
              Kondisi Stabilitas
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              <p>
                Sistem stabil jika <code className="formula-text">ρ {'<'} 1</code>, yang berarti 
                laju kedatangan lebih kecil dari kapasitas pelayanan total (2μ).
              </p>
              <p className="mt-2">
                Jika ρ ≥ 1, antrian akan tumbuh tanpa batas dan sistem tidak dapat beroperasi dengan baik.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}