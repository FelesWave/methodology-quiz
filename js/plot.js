/* Shared pole colors and barycentric triangle mesh for the compass plot. */
(function (root) {
  var N = 28;

  function parseColor(value) {
    var text = String(value || "").trim();
    var hex = text.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (hex) {
      var h = hex[1];
      if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      return {
        r: parseInt(h.slice(0, 2), 16),
        g: parseInt(h.slice(2, 4), 16),
        b: parseInt(h.slice(4, 6), 16)
      };
    }
    var rgb = text.match(/^rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)/i);
    if (rgb) {
      return { r: Number(rgb[1]), g: Number(rgb[2]), b: Number(rgb[3]) };
    }
    return { r: 80, g: 70, b: 60 };
  }

  function cssColor(name, fallback) {
    var raw = "";
    if (root.getComputedStyle) {
      raw = getComputedStyle(document.documentElement).getPropertyValue(name);
    }
    return parseColor(raw || fallback);
  }

  function colors() {
    return {
      word: cssColor("--word", "#6d3830"),
      mysticism: cssColor("--mysticism", "#463e62"),
      clarity: cssColor("--clarity", "#34503c"),
      ink: cssColor("--ink", "#2a2118"),
      paper: cssColor("--paper", "#f3ecdf"),
      inkSoft: cssColor("--ink-soft", "#4a3f34"),
      wordHex: fallbackHex("--word", "#6d3830"),
      mysticismHex: fallbackHex("--mysticism", "#463e62"),
      clarityHex: fallbackHex("--clarity", "#34503c")
    };
  }

  function fallbackHex(name, fallback) {
    var raw = "";
    if (root.getComputedStyle) {
      raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }
    return raw || fallback;
  }

  function mix(bary, palette) {
    return {
      r: bary.word * palette.word.r + bary.mysticism * palette.mysticism.r + bary.clarity * palette.clarity.r,
      g: bary.word * palette.word.g + bary.mysticism * palette.mysticism.g + bary.clarity * palette.clarity.g,
      b: bary.word * palette.word.b + bary.mysticism * palette.mysticism.b + bary.clarity * palette.clarity.b
    };
  }

  function cssRgb(color) {
    return "rgb(" + Math.round(color.r) + ", " + Math.round(color.g) + ", " + Math.round(color.b) + ")";
  }

  function indexOf(i, j) {
    return (i * (2 * N + 3 - i)) / 2 + j;
  }

  function lattice(Score) {
    var nodes = [];
    var i;
    var j;
    for (i = 0; i <= N; i += 1) {
      for (j = 0; j <= N - i; j += 1) {
        var bary = { clarity: i / N, word: j / N, mysticism: (N - i - j) / N };
        nodes.push({ bary: bary, point: Score.pointFromBary(bary) });
      }
    }
    return nodes;
  }

  function triangles(Score, palette) {
    var nodes = lattice(Score);
    var cells = [];
    var i;
    var j;
    function cell(a, b, c) {
      var bary = {
        word: (a.bary.word + b.bary.word + c.bary.word) / 3,
        mysticism: (a.bary.mysticism + b.bary.mysticism + c.bary.mysticism) / 3,
        clarity: (a.bary.clarity + b.bary.clarity + c.bary.clarity) / 3
      };
      cells.push({
        points: [a.point, b.point, c.point],
        color: cssRgb(mix(bary, palette))
      });
    }
    for (i = 0; i < N; i += 1) {
      for (j = 0; j < N - i; j += 1) {
        var a = nodes[indexOf(i, j)];
        var b = nodes[indexOf(i, j + 1)];
        var c = nodes[indexOf(i + 1, j)];
        cell(a, b, c);
        if (j < N - i - 1) {
          cell(b, nodes[indexOf(i + 1, j + 1)], c);
        }
      }
    }
    return cells;
  }


  function barycentric(p, a, b, c) {
    var den = (b.y - c.y) * (a.x - c.x) + (c.x - b.x) * (a.y - c.y);
    if (!den) return { a: -1, b: -1, c: -1 };
    var u = ((b.y - c.y) * (p.x - c.x) + (c.x - b.x) * (p.y - c.y)) / den;
    var v = ((c.y - a.y) * (p.x - c.x) + (a.x - c.x) * (p.y - c.y)) / den;
    return { a: u, b: v, c: 1 - u - v };
  }

  function raster(Score, palette, width, height) {
    var box = Score.GEOMETRY.viewBox;
    var canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext("2d");
    var image = ctx.createImageData(width, height);
    var px = image.data;
    var sx = width / box[2];
    var sy = height / box[3];
    var g = Score.GEOMETRY;
    var offsets = [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]];
    var y;
    var x;
    for (y = 0; y < height; y += 1) {
      for (x = 0; x < width; x += 1) {
        var r = 0;
        var gc = 0;
        var b = 0;
        var a = 0;
        var s;
        for (s = 0; s < offsets.length; s += 1) {
          var p = {
            x: box[0] + (x + offsets[s][0]) / sx,
            y: box[1] + (y + offsets[s][1]) / sy
          };
          var w = barycentric(p, g.clarity, g.word, g.mysticism);
          if (w.a >= 0 && w.b >= 0 && w.c >= 0) {
            var mixed = mix({ clarity: w.a, word: w.b, mysticism: w.c }, palette);
            r += mixed.r;
            gc += mixed.g;
            b += mixed.b;
            a += 1;
          }
        }
        if (a) {
          var i = (y * width + x) * 4;
          px[i] = Math.round(r / a);
          px[i + 1] = Math.round(gc / a);
          px[i + 2] = Math.round(b / a);
          px[i + 3] = Math.round((a / offsets.length) * 255);
        }
      }
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
  }

  root.QuizPlot = {
    N: N,
    parseColor: parseColor,
    colors: colors,
    mix: mix,
    cssRgb: cssRgb,
    triangles: triangles,
    barycentric: barycentric,
    raster: raster
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
