/* Client-side result card. No network, no libraries. Always drawn in the
   light paper palette so a shared image stays consistent. */
(function (root) {
  var WIDTH = 1080;
  var HEIGHT = 1350;
  var SITE = "feleswave.github.io/methodology-quiz";
  var FILENAME = "methodology-quiz-result.png";
  var LIGHT = {
    paper: "#f3ecdf",
    ink: "#2a2118",
    inkSoft: "#4a3f34",
    word: { r: 109, g: 56, b: 48 },
    mysticism: { r: 70, g: 62, b: 98 },
    clarity: { r: 52, g: 80, b: 60 },
    track: "rgba(42, 33, 24, 0.12)",
    glow1: "rgba(255, 252, 246, 0.85)",
    glow2: "rgba(120, 84, 48, 0.07)",
    glow3: "rgba(90, 60, 40, 0.05)"
  };
  var SERIF = 'Georgia, "Iowan Old Style", "Palatino Linotype", Palatino, "Times New Roman", serif';

  function waitForFonts() {
    if (!document.fonts) return Promise.resolve();
    var load = function (spec) {
      try {
        return document.fonts.load(spec);
      } catch (error) {
        return Promise.resolve();
      }
    };
    var ready = document.fonts.ready ? document.fonts.ready : Promise.resolve();
    return ready.then(function () {
      return Promise.all([
        load("24px " + SERIF),
        load("italic 24px " + SERIF),
        load("64px " + SERIF)
      ]);
    }).catch(function () {});
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text || "").split(/\s+/);
    var lines = [];
    var current = "";
    words.forEach(function (word) {
      var next = current ? current + " " + word : word;
      if (ctx.measureText(next).width <= maxWidth) {
        current = next;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    });
    if (current) lines.push(current);
    return lines;
  }

  function rgb(color) {
    return "rgb(" + Math.round(color.r) + ", " + Math.round(color.g) + ", " + Math.round(color.b) + ")";
  }

  function fillTriangle(ctx, result, originX, originY, scale) {
    var Score = root.QuizScore;
    var Plot = root.QuizPlot;
    var palette = LIGHT;
    var raster = Plot.raster(Score, palette, Math.round(480 * scale * 2), Math.round(344 * scale * 2));
    ctx.save();
    ctx.translate(originX, originY);
    ctx.scale(scale, scale);
    ctx.drawImage(raster, 0, 0, 480, 344);
    var g = Score.GEOMETRY;
    ctx.beginPath();
    ctx.moveTo(g.clarity.x, g.clarity.y);
    ctx.lineTo(g.word.x, g.word.y);
    ctx.lineTo(g.mysticism.x, g.mysticism.y);
    ctx.closePath();
    ctx.strokeStyle = LIGHT.ink;
    ctx.lineWidth = 1.8;
    ctx.lineJoin = "round";
    ctx.stroke();
    var mid = Score.centroid();
    ["word", "mysticism", "clarity"].forEach(function (pole) {
      ctx.beginPath();
      ctx.moveTo(mid.x, mid.y);
      ctx.lineTo(g[pole].x, g[pole].y);
      ctx.strokeStyle = "rgba(42, 33, 24, 0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    var labels = [
      { pole: "clarity", text: "Clarity", x: g.clarity.x, y: g.clarity.y - 22, color: rgb(LIGHT.clarity) },
      { pole: "word", text: "Word Sorcery", x: g.word.x, y: g.word.y + 32, color: rgb(LIGHT.word) },
      { pole: "mysticism", text: "Mysticism", x: g.mysticism.x, y: g.mysticism.y + 32, color: rgb(LIGHT.mysticism) }
    ];
    ctx.font = "22px " + SERIF;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    labels.forEach(function (label) {
      ctx.fillStyle = label.color;
      ctx.fillText(label.text, label.x, label.y);
    });
    var p = result.point;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 14, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(243, 236, 223, 0.95)";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = LIGHT.ink;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = LIGHT.paper;
    ctx.stroke();
    ctx.restore();
  }

  function drawCard(result, archetype, options) {
    var canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = LIGHT.paper;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    var glow = ctx.createRadialGradient(0, 0, 40, 0, 0, 700);
    glow.addColorStop(0, LIGHT.glow1);
    glow.addColorStop(1, "rgba(255, 252, 246, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    var corner = ctx.createRadialGradient(WIDTH, HEIGHT, 40, WIDTH, HEIGHT, 700);
    corner.addColorStop(0, LIGHT.glow2);
    corner.addColorStop(1, "rgba(120, 84, 48, 0)");
    ctx.fillStyle = corner;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    var pad = 88;
    var y = pad;
    ctx.fillStyle = LIGHT.ink;
    ctx.beginPath();
    ctx.moveTo(pad + 16, pad);
    ctx.lineTo(pad + 32, pad + 28);
    ctx.lineTo(pad, pad + 28);
    ctx.closePath();
    ctx.strokeStyle = LIGHT.ink;
    ctx.lineWidth = 2;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(pad + 16, pad + 20.5, 2.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = "22px " + SERIF;
    ctx.fillStyle = LIGHT.inkSoft;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.letterSpacing = "0.14em";
    if (ctx.letterSpacing !== undefined) ctx.letterSpacing = "0.14em";
    ctx.fillText("WORD SORCERY  ·  MYSTICISM  ·  CLARITY", pad + 48, pad + 16);
    ctx.letterSpacing = "0px";

    y = pad + 86;
    ctx.font = "22px " + SERIF;
    ctx.fillStyle = LIGHT.inkSoft;
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    var kicker = "YOUR RESULT";
    var lengthLabel = options && options.lengthLabel ? String(options.lengthLabel) : "";
    if (lengthLabel) kicker += "  ·  " + lengthLabel.toUpperCase();
    ctx.fillText(kicker, pad, y);

    y += 70;
    var title = archetype && archetype.title ? archetype.title : "A result";
    var titleSize = 72;
    ctx.fillStyle = LIGHT.ink;
    ctx.font = titleSize + "px " + SERIF;
    var titleWidth = WIDTH - pad * 2;
    while (titleSize > 48 && ctx.measureText(title).width > titleWidth) {
      titleSize -= 2;
      ctx.font = titleSize + "px " + SERIF;
    }
    var titleLines = wrapText(ctx, title, titleWidth);
    titleLines.forEach(function (line) {
      ctx.fillText(line, pad, y);
      y += titleSize * 1.1;
    });

    var tagline = archetype && archetype.tagline ? archetype.tagline : "";
    if (tagline) {
      y -= titleSize * 0.25;
      ctx.font = "italic 36px " + SERIF;
      ctx.fillStyle = LIGHT.inkSoft;
      var tagLines = wrapText(ctx, tagline, titleWidth);
      tagLines.forEach(function (line) {
        ctx.fillText(line, pad, y + 14);
        y += 50;
      });
      ctx.fillStyle = LIGHT.ink;
    }

    y += 18;
    var urlY = HEIGHT - 64;
    var meterH = 52;
    var meterBlock = meterH * 3;
    var metersTop = urlY - 36 - meterBlock;
    var description = archetype && archetype.description ? archetype.description : "";
    var descSize = 32;
    var descMax = Math.min(300, metersTop - y - 420);
    if (descMax < 160) descMax = 160;
    function layoutDesc(size) {
      ctx.font = size + "px " + SERIF;
      return wrapText(ctx, description, titleWidth);
    }
    var descLines = layoutDesc(descSize);
    while ((descLines.length * descSize * 1.45) > descMax && descSize > 24) {
      descSize -= 1;
      descLines = layoutDesc(descSize);
    }
    ctx.fillStyle = LIGHT.ink;
    ctx.font = descSize + "px " + SERIF;
    var lineHeight = descSize * 1.45;
    var allowedLines = Math.max(1, Math.floor(descMax / lineHeight));
    descLines.slice(0, allowedLines).forEach(function (line) {
      ctx.fillText(line, pad, y);
      y += lineHeight;
    });

    var plotBox = { w: 480, h: 344 };
    var minTop = 40;
    var minBottom = 52;
    var available = metersTop - y;
    var scale = Math.min((WIDTH - pad * 2) / plotBox.w, (available - minTop - minBottom) / plotBox.h, 1.35);
    if (scale < 0.8) scale = 0.8;
    var plotWidth = plotBox.w * scale;
    var plotHeight = plotBox.h * scale;
    var extra = Math.max(0, available - minTop - minBottom - plotHeight);
    var plotTop = y + minTop + extra * 0.35;
    var plotLeft = (WIDTH - plotWidth) / 2;
    fillTriangle(ctx, result, plotLeft, plotTop, scale);

    var meters = [
      { name: "Word Sorcery", key: "word", color: rgb(LIGHT.word) },
      { name: "Mysticism", key: "mysticism", color: rgb(LIGHT.mysticism) },
      { name: "Clarity", key: "clarity", color: rgb(LIGHT.clarity) }
    ];
    meters.forEach(function (meter, index) {
      var my = metersTop + index * meterH;
      var percent = result.percents[meter.key];
      ctx.font = "26px " + SERIF;
      ctx.fillStyle = LIGHT.ink;
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(meter.name, pad, my);
      ctx.textAlign = "right";
      ctx.fillText(percent + "%", WIDTH - pad, my);
      var trackY = my + 12;
      var trackW = WIDTH - pad * 2;
      ctx.fillStyle = LIGHT.track;
      ctx.fillRect(pad, trackY, trackW, 8);
      ctx.fillStyle = meter.color;
      ctx.fillRect(pad, trackY, trackW * (percent / 100), 8);
    });

    ctx.font = "22px " + SERIF;
    ctx.fillStyle = LIGHT.inkSoft;
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(SITE, WIDTH / 2, urlY);
    return canvas;
  }

  function render(result, archetype, options) {
    return waitForFonts().then(function () {
      return drawCard(result, archetype, options || {});
    });
  }

  function toBlob(canvas) {
    return new Promise(function (resolve, reject) {
      if (!canvas.toBlob) {
        try {
          var data = canvas.toDataURL("image/png");
          var bytes = atob(data.split(",")[1]);
          var arr = new Uint8Array(bytes.length);
          for (var i = 0; i < bytes.length; i += 1) arr[i] = bytes.charCodeAt(i);
          resolve(new Blob([arr], { type: "image/png" }));
        } catch (error) {
          reject(error);
        }
        return;
      }
      canvas.toBlob(function (blob) {
        if (blob) resolve(blob);
        else reject(new Error("Could not make a PNG"));
      }, "image/png");
    });
  }

  function canCopyImage() {
    return Boolean(
      root.ClipboardItem &&
      navigator.clipboard &&
      typeof navigator.clipboard.write === "function"
    );
  }

  function canShareFile() {
    return Boolean(navigator.share && navigator.canShare && typeof File !== "undefined");
  }

  function fileFromBlob(blob) {
    return new File([blob], FILENAME, { type: "image/png" });
  }

  function canShareThis(file) {
    if (!canShareFile()) return false;
    try {
      return navigator.canShare({ files: [file] });
    } catch (error) {
      return false;
    }
  }

  function save(result, archetype, status, options) {
    return render(result, archetype, options).then(toBlob).then(function (blob) {
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      if (status) status.textContent = "Image saved.";
    }).catch(function () {
      if (status) status.textContent = "Couldn't save the image.";
    });
  }

  function copy(result, archetype, status, options) {
    if (!canCopyImage()) {
      if (status) status.textContent = "Copying images is not supported in this browser. You can save the image instead.";
      return Promise.resolve();
    }
    var blobPromise = render(result, archetype, options).then(toBlob);
    var item;
    try {
      item = new ClipboardItem({ "image/png": blobPromise });
    } catch (error) {
      return blobPromise.then(function (blob) {
        return navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      }).then(function () {
        if (status) status.textContent = "Image copied.";
      }).catch(function () {
        if (status) status.textContent = "Couldn't copy the image. You can save it instead.";
      });
    }
    return navigator.clipboard.write([item]).then(function () {
      if (status) status.textContent = "Image copied.";
    }).catch(function () {
      if (status) status.textContent = "Couldn't copy the image. You can save it instead.";
    });
  }

  function shareImage(result, archetype, status, options) {
    return render(result, archetype, options).then(toBlob).then(function (blob) {
      var file = fileFromBlob(blob);
      if (!canShareThis(file)) {
        return save(result, archetype, status, options);
      }
      var payload = {
        files: [file],
        title: (archetype && archetype.title ? archetype.title + " · " : "") + "Word Sorcery · Mysticism · Clarity",
        text: "My result from the methodology quiz."
      };
      return navigator.share(payload).then(function () {
        if (status) status.textContent = "Image shared.";
      }).catch(function (error) {
        if (error && error.name === "AbortError") {
          if (status) status.textContent = "Share cancelled.";
          return;
        }
        return save(result, archetype, status, options);
      });
    }).catch(function () {
      if (status) status.textContent = "Couldn't share the image. You can save it instead.";
    });
  }

  root.QuizResultCard = {
    WIDTH: WIDTH,
    HEIGHT: HEIGHT,
    FILENAME: FILENAME,
    render: render,
    save: save,
    copy: copy,
    shareImage: shareImage,
    canCopyImage: canCopyImage,
    canShareFile: canShareFile,
    canShareThis: function (blob) {
      try {
        return canShareThis(fileFromBlob(blob));
      } catch (error) {
        return false;
      }
    }
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
