import svgpath from 'svgpath';

/** Change only the path data in Maker.js output, leaving layer IDs and styling intact. */
export function toRelativePaths(svg: string): string {
  return svg.replace(/(<path\b[^>]*?\sd=")([^"]+)"/g, (match, prefix, data) => {
    const path = svgpath(data);
    if ('err' in path && path.err) return match;

    // rel() preserves the first M of each path. Use the same 0.001 precision
    // as the Maker.js exporter to avoid floating-point noise in the offsets.
    return prefix + path.rel().round(3).toString() + '"';
  });
}
