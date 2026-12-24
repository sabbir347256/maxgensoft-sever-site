const pick = (source: Record<string, unknown> | undefined, keys: string[]) => {
  const result: Record<string, unknown> = {};
  if (!source) return result;
  keys.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(source, key) && source[key] !== undefined) {
      result[key] = source[key];
    }
  });
  return result;
};

export default pick;
