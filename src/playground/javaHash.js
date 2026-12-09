// Same maths as java.util.HashMap: String.hashCode, spread (h ^ h>>>16), index = hash & (n-1)
export function javaStringHash(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0
  return h
}
export const spread = (h) => h ^ (h >>> 16)
export const indexFor = (hash, cap) => spread(hash) & (cap - 1)
