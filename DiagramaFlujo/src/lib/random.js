// Exponencial(media) con U~(0,1): -media * ln(1-U)
export function expRand(mean) {
  const u = Math.random();
  return -mean * Math.log(1 - u);
}

// Poisson por método de Knuth
export function poissonKnuth(lambda) {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1.0;
  do {
    k += 1;
    p *= Math.random();
  } while (p > L);
  return k - 1;
}

// Dados 1..6
export const dado = () => 1 + Math.floor(Math.random() * 6);

// helper formato
export const f1 = (x) => x.toFixed(1);
export const f2 = (x) => x.toFixed(2);
