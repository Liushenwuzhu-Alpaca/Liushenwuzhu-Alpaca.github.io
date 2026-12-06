/**
 * 按咏唱名或文章标识派生确定性几何参数：
 * - rings: 同心圆环数（2-5）
 * - azimuth: 指针方位角（0-330°，30° 步进，对应星盘外圈 12 主刻度）
 */
export function getChantGeometry(name: string): { rings: number, azimuth: number } {
  let s = 0
  for (let i = 0; i < name.length; i++) s = (s * 31 + name.charCodeAt(i)) >>> 0
  const rings = 2 + (s % 4)
  const rawGap = ((s >> 3) % 12) * 30
  const azimuth = ((rawGap % 360) + 360) % 360
  return { rings, azimuth }
}
