/**
  @param {Array<[number, number]>} rngs
  @param {number} thrshld 
  @returns {Array<[number, number]>} 
 */

const mergeTimeRanges = (rngs, thrshld) => {
  if (!Array.isArray(rngs) || rngs.length === 0) return [];

  const srtd = [...rngs].sort((a, b) => a[0] - b[0]);

  const merged = [];
  let [crntStrt, crntEnd] = srtd[0];

  for (let i = 1; i < srtd.length; i++) {
    const [nxtStrt, nxtEnd] = srtd[i];

    if (nxtStrt <= crntEnd + thrshld) {
      crntEnd = Math.max(crntEnd, nxtEnd);
    } else {
      merged.push([crntStrt, crntEnd]);
      [crntStrt, crntEnd] = [nxtStrt, nxtEnd];
    }
  }

  merged.push([crntStrt, crntEnd]);
  return merged;
};

module.exports = {
  mergeTimeRanges
};
