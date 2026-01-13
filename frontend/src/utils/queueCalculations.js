/**
 * Fungsi untuk menghitung sistem antrian M/M/2
 * @param {number} interArrivalTime - Waktu antar kedatangan rata-rata (menit)
 * @param {number} serviceTime - Waktu pelayanan rata-rata per pelayan (menit)
 * @returns {object} Hasil perhitungan sistem antrian M/M/2
 */
export function calculateMM2Queue(interArrivalTime, serviceTime) {
  // Jumlah server (pelayan)
  const c = 2;
  
  // Parameter dasar
  // λ (lambda): Laju kedatangan = 1 / waktu antar kedatangan
  const lambda = 1 / interArrivalTime;
  
  // μ (mu): Laju pelayanan per pelayan = 1 / waktu pelayanan
  const mu = 1 / serviceTime;
  
  // ρ (rho): Utilisasi sistem = λ / (c × μ)
  // Untuk M/M/2: ρ = λ / (2μ)
  const rho = lambda / (c * mu);
  
  // Validasi stabilitas sistem
  // Sistem stabil jika ρ < 1
  const isStable = rho < 1;
  
  // Perhitungan P₀ (Probabilitas sistem kosong)
  // P₀ = 1 / [Σ(n=0 to c-1) (λ/μ)ⁿ/n! + (λ/μ)ᶜ/(c!(1-ρ))]
  // Untuk M/M/2:
  // P₀ = 1 / [1 + (λ/μ) + (λ/μ)²/(2!(1-ρ))]
  
  const lambdaOverMu = lambda / mu;
  
  let sumPart = 0;
  // Hitung Σ(n=0 to c-1) (λ/μ)ⁿ/n!
  for (let n = 0; n < c; n++) {
    sumPart += Math.pow(lambdaOverMu, n) / factorial(n);
  }
  
  // Tambahkan bagian untuk n ≥ c
  // (λ/μ)ᶜ / (c! × (1-ρ))
  const lastTerm = Math.pow(lambdaOverMu, c) / (factorial(c) * (1 - rho));
  
  const p0 = 1 / (sumPart + lastTerm);
  
  // Lq: Jumlah rata-rata pelanggan dalam antrian
  // Lq = P₀ × (λ/μ)ᶜ × ρ / [c! × (1-ρ)²]
  const lq = (p0 * Math.pow(lambdaOverMu, c) * rho) / (factorial(c) * Math.pow(1 - rho, 2));
  
  // L: Jumlah rata-rata pelanggan dalam sistem
  // L = Lq + λ/μ
  const l = lq + lambdaOverMu;
  
  // Wq: Waktu tunggu rata-rata dalam antrian (Hukum Little)
  // Wq = Lq / λ
  const wq = lq / lambda;
  
  // W: Waktu rata-rata dalam sistem
  // W = Wq + 1/μ (waktu pelayanan)
  const w = wq + (1 / mu);
  
  return {
    // Parameter input
    lambda,
    mu,
    rho,
    
    // Probabilitas
    p0,
    
    // Metrik jumlah pelanggan
    lq,  // Jumlah rata-rata dalam antrian
    l,   // Jumlah rata-rata dalam sistem
    
    // Metrik waktu
    wq,  // Waktu tunggu rata-rata dalam antrian
    w,   // Waktu rata-rata dalam sistem
    
    // Status sistem
    isStable,
    
    // Jumlah server
    servers: c
  };
}

/**
 * Fungsi helper untuk menghitung faktorial
 * @param {number} n - Bilangan untuk dihitung faktorialnya
 * @returns {number} Nilai faktorial dari n
 */
function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}