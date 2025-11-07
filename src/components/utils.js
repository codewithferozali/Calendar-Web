// convert 'HH:MM' to Y offset in pixels (each hour = 60px)
export function timeToY(t){
  const [hh,mm] = t.split(':').map(Number);
  return hh*60 + Math.round(mm);
}
