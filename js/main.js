(function () {
  var quiz = globalThis.QUIZ_DATA;
  var Score = globalThis.QuizScore;
  var app = document.getElementById("app");
  var baseTitle = document.title;
  var historyOk = true;
  var state = blankState("intro");

  function blankAnswers() {
    return quiz.questions.map(function () {
      return null;
    });
  }

  function blankState(screen) {
    return { screen: screen, index: 0, answers: blankAnswers() };
  }

  function snapshot() {
    return {
      screen: state.screen,
      index: state.index,
      answers: state.answers.slice()
    };
  }

  function basePath() {
    var params = new URLSearchParams(location.search);
    params.delete("r");
    var query = params.toString();
    return location.pathname + (query ? "?" + query : "");
  }

  function urlFor(next) {
    if (next.screen === "result" && next.answers.every(function (value) { return value !== null; })) {
      return basePath() + Score.encodeHash(next.answers);
    }
    return basePath();
  }

  function commit(next, method, shouldFocus) {
    state = {
      screen: next.screen,
      index: next.index,
      answers: next.answers.slice()
    };
    var nextUrl = urlFor(state);
    if (historyOk) {
      try {
        history[method || "pushState"](snapshot(), "", nextUrl);
      } catch (error) {
        historyOk = false;
        if (state.screen === "result") {
          location.hash = Score.encodeHash(state.answers);
        }
      }
    } else if (state.screen === "result") {
      location.hash = Score.encodeHash(state.answers);
    } else if (location.hash) {
      location.hash = "";
    }
    render();
    window.scrollTo(0, 0);
    if (shouldFocus) focusHeading();
  }

  function goBack() {
    if (state.screen !== "question") return;
    if (historyOk) {
      history.back();
      return;
    }
    if (state.index > 0) {
      commit({ screen: "question", index: state.index - 1, answers: state.answers.slice() }, "pushState", true);
    } else {
      commit({ screen: "intro", index: 0, answers: state.answers.slice() }, "pushState", true);
    }
  }

  function choose(answerIndex) {
    var answers = state.answers.slice();
    answers[state.index] = answerIndex;
    state.answers = answers;
    if (historyOk) {
      try {
        history.replaceState(snapshot(), "", urlFor(state));
      } catch (error) {
        historyOk = false;
      }
    }
    if (state.index < quiz.questions.length - 1) {
      commit({ screen: "question", index: state.index + 1, answers: answers }, "pushState", true);
    } else {
      commit({ screen: "result", index: state.index, answers: answers }, "pushState", true);
    }
  }

  function begin() {
    commit(blankState("question"), "pushState", true);
  }

  function retake() {
    commit(blankState("intro"), "pushState", true);
  }

  function focusHeading() {
    var heading = document.getElementById("screen-heading");
    if (!heading) return;
    heading.setAttribute("tabindex", "-1");
    heading.focus();
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var value = attrs[key];
        if (value == null || value === false) return;
        if (key === "className") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key.indexOf("on") === 0 && typeof value === "function") {
          node.addEventListener(key.slice(2).toLowerCase(), value);
        } else {
          node.setAttribute(key, value === true ? "" : String(value));
        }
      });
    }
    (children || []).forEach(function (child) {
      if (child == null || child === false) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function render() {
    document.body.setAttribute("data-screen", state.screen);
    clear(app);
    if (state.screen === "question") renderQuestion();
    else if (state.screen === "result") renderResult();
    else renderIntro();
  }

  function renderIntro() {
    document.title = baseTitle;
    var section = el("section", { className: "screen", "aria-labelledby": "screen-heading" });
    section.appendChild(el("h2", { id: "screen-heading", className: "screen-title", text: "How you back up what you believe" }));
    quiz.intro.forEach(function (paragraph) {
      section.appendChild(el("p", { className: "prose", text: paragraph }));
    });
    section.appendChild(el("div", { className: "actions" }, [
      el("button", { type: "button", className: "btn btn-begin", onClick: begin, text: "Begin" })
    ]));
    app.appendChild(section);
  }

  function renderQuestion() {
    document.title = baseTitle;
    var question = quiz.questions[state.index];
    var total = quiz.questions.length;
    var number = state.index + 1;
    var section = el("section", { className: "screen", "aria-labelledby": "screen-heading" });
    var labelId = "progress-label";
    section.appendChild(el("p", { id: labelId, className: "progress-label", text: "Question " + number + " of " + total }));
    var track = el("div", {
      className: "progress",
      role: "progressbar",
      "aria-valuemin": "1",
      "aria-valuemax": String(total),
      "aria-valuenow": String(number),
      "aria-labelledby": labelId
    });
    track.appendChild(el("span", { className: "progress-fill", style: "width: " + ((number / total) * 100) + "%" }));
    section.appendChild(track);
    section.appendChild(el("h2", { id: "screen-heading", className: "question", text: question.text }));
    var group = el("div", { className: "answers", role: "group", "aria-labelledby": "screen-heading" });
    question.answers.forEach(function (answer, index) {
      var selected = state.answers[state.index] === index;
      var button = el("button", {
        type: "button",
        className: "answer" + (answer.text.charAt(0) === "\u201C" ? " answer-quote" : ""),
        "aria-pressed": selected ? "true" : "false",
        "data-index": String(index),
        onClick: function () { choose(index); }
      });
      button.textContent = answer.text;
      group.appendChild(button);
    });
    section.appendChild(group);
    var backLabel = state.index === 0 ? "Back to the introduction" : "Back to the previous question";
    section.appendChild(el("div", { className: "actions actions-back" }, [
      el("button", { type: "button", className: "btn btn-ghost", onClick: goBack, "aria-label": backLabel, text: "Back" })
    ]));
    app.appendChild(section);
  }

  function renderResult() {
    var result = Score.scoreAnswers(quiz.questions, state.answers);
    var archetype = quiz.archetypes[result.archetypeId] || {
      title: "An unclear result",
      description: "These answers do not match a prepared result."
    };
    document.title = archetype.title + " · " + baseTitle;
    var section = el("section", { className: "screen", "aria-labelledby": "screen-heading" });
    section.appendChild(el("p", { className: "result-kicker", text: "Your result" }));
    section.appendChild(el("h2", { id: "screen-heading", className: "archetype", "data-archetype": result.archetypeId, text: archetype.title }));
    section.appendChild(el("p", { className: "prose", text: archetype.description }));
    section.appendChild(renderPlot(result));
    section.appendChild(renderMeters(result));
    var status = el("p", { id: "share-status", className: "share-status", role: "status", "aria-live": "polite" });
    var linkField = el("input", {
      id: "share-link",
      className: "share-link",
      type: "text",
      readonly: "readonly",
      hidden: "hidden",
      value: shareUrl(),
      "aria-label": "Link to this result"
    });
    var Card = globalThis.QuizResultCard;
    var actions = [
      el("button", {
        type: "button",
        className: "btn",
        onClick: function () { share(status, linkField); },
        text: "Share result"
      }),
      el("button", {
        type: "button",
        className: "btn btn-ghost",
        onClick: function () {
          if (!Card) return;
          Card.save(result, archetype, status);
        },
        text: "Save image"
      })
    ];
    if (Card && Card.canCopyImage()) {
      actions.push(el("button", {
        type: "button",
        className: "btn btn-ghost",
        onClick: function () { Card.copy(result, archetype, status); },
        text: "Copy image"
      }));
    }
    var shareImageOk = false;
    if (Card && navigator.share && navigator.canShare && typeof File !== "undefined") {
      try {
        var probe = new File([new Blob(["x"], { type: "image/png" })], "x.png", { type: "image/png" });
        shareImageOk = navigator.canShare({ files: [probe] });
      } catch (error) {
        shareImageOk = false;
      }
    }
    if (shareImageOk) {
      actions.push(el("button", {
        type: "button",
        className: "btn btn-ghost",
        onClick: function () { Card.shareImage(result, archetype, status); },
        text: "Share image"
      }));
    }
    actions.push(el("button", { type: "button", className: "btn btn-ghost", onClick: retake, text: "Retake" }));
    section.appendChild(el("div", { className: "actions" }, actions));
    section.appendChild(status);
    if (!Card || !Card.canCopyImage()) {
      section.appendChild(el("p", {
        className: "copy-note",
        text: "Copying images is not supported in this browser. You can save the image instead."
      }));
    }
    section.appendChild(linkField);
    section.appendChild(el("p", {
      className: "fine-print",
      text: "A shared link opens this same result. It only stores which answers you picked."
    }));
    app.appendChild(section);
  }

  function shareUrl() {
    return location.href.split("#")[0] + Score.encodeHash(state.answers);
  }

  function shareSummary(result) {
    var archetype = quiz.archetypes[result.archetypeId];
    var title = archetype ? archetype.title : "A result";
    var parts = Score.POLES.map(function (pole) {
      return quiz.poles[pole].name + " " + result.percents[pole] + "%";
    });
    return title + ": " + parts.join(", ") + ".";
  }

  function fallbackCopy(url) {
    var area = document.createElement("textarea");
    area.value = url;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      copied = false;
    }
    document.body.removeChild(area);
    return copied;
  }

  function within(promise, ms) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () {
        reject(new Error("timeout"));
      }, ms);
      Promise.resolve(promise).then(function (value) {
        clearTimeout(timer);
        resolve(value);
      }, function (error) {
        clearTimeout(timer);
        reject(error);
      });
    });
  }

  function share(status, linkField) {
    var result = Score.scoreAnswers(quiz.questions, state.answers);
    var url = shareUrl();
    var payload = { title: document.title, text: shareSummary(result), url: url };
    linkField.value = url;

    function showLink(message) {
      linkField.hidden = false;
      linkField.removeAttribute("hidden");
      status.textContent = message;
      linkField.focus();
      linkField.select();
    }

    function afterShareAttempt() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        within(navigator.clipboard.writeText(url), 1200).then(function () {
          status.textContent = "Link copied.";
        }).catch(function () {
          if (fallbackCopy(url)) status.textContent = "Link copied.";
          else showLink("Copy this link to share your result.");
        });
        return;
      }
      if (fallbackCopy(url)) status.textContent = "Link copied.";
      else showLink("Copy this link to share your result.");
    }

    if (navigator.share) {
      try {
        var pending = navigator.share(payload);
        if (pending && typeof pending.then === "function") {
          within(pending, 2500).then(function () {
            status.textContent = "Shared.";
          }).catch(function (error) {
            if (error && error.name === "AbortError") {
              status.textContent = "Share cancelled.";
              return;
            }
            afterShareAttempt();
          });
          return;
        }
      } catch (error) {
        afterShareAttempt();
        return;
      }
    }
    afterShareAttempt();
  }

  function renderMeters(result) {
    var list = el("ul", { className: "meters" });
    Score.POLES.forEach(function (pole) {
      var percent = result.percents[pole];
      var row = el("li", { className: "meter" });
      row.appendChild(el("span", { className: "meter-name", text: quiz.poles[pole].name }));
      row.appendChild(el("span", { className: "meter-value", "data-pole": pole, text: percent + "%" }));
      var track = el("span", { className: "meter-track", "aria-hidden": "true" });
      track.appendChild(el("span", {
        className: "meter-fill pole-" + pole,
        style: "width: " + percent + "%"
      }));
      row.appendChild(track);
      list.appendChild(row);
    });
    return list;
  }

  function svgEl(name, attrs) {
    var node = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs || {}).forEach(function (key) {
      node.setAttribute(key, String(attrs[key]));
    });
    return node;
  }

  function renderPlot(result) {
    var geometry = Score.GEOMETRY;
    var point = result.point;
    var box = geometry.viewBox;
    var names = {
      word: quiz.poles.word.name,
      mysticism: quiz.poles.mysticism.name,
      clarity: quiz.poles.clarity.name
    };
    var description = names.clarity + " is the top corner, " + names.word +
      " the lower left, and " + names.mysticism + " the lower right. Your point is " +
      result.percents.word + "% toward " + names.word + ", " +
      result.percents.mysticism + "% toward " + names.mysticism + ", and " +
      result.percents.clarity + "% toward " + names.clarity + ".";

    var svg = svgEl("svg", {
      class: "plot",
      viewBox: box.join(" "),
      role: "img",
      "aria-labelledby": "plot-title plot-desc"
    });
    var title = svgEl("title", { id: "plot-title" });
    title.textContent = "Your result inside the triangle";
    var desc = svgEl("desc", { id: "plot-desc" });
    desc.textContent = description;
    svg.appendChild(title);
    svg.appendChild(desc);

    var vertices = [geometry.clarity, geometry.word, geometry.mysticism];
    var points = vertices.map(function (vertex) {
      return vertex.x + "," + vertex.y;
    }).join(" ");
    var palette = (globalThis.QuizPlot && QuizPlot.colors) ? QuizPlot.colors() : null;
    if (palette && globalThis.QuizPlot.raster) {
      var fill = QuizPlot.raster(Score, palette, box[2] * 2, box[3] * 2);
      var href = fill.toDataURL("image/png");
      var image = svgEl("image", {
        href: href,
        x: String(box[0]),
        y: String(box[1]),
        width: String(box[2]),
        height: String(box[3]),
        preserveAspectRatio: "none",
        class: "plot-mesh",
        "aria-hidden": "true"
      });
      image.setAttributeNS("http://www.w3.org/1999/xlink", "href", href);
      svg.appendChild(image);
    }
    svg.appendChild(svgEl("polygon", {
      points: points,
      class: "plot-face"
    }));

    var middle = Score.centroid();
    ["word", "mysticism", "clarity"].forEach(function (pole) {
      svg.appendChild(svgEl("line", {
        x1: middle.x,
        y1: middle.y,
        x2: geometry[pole].x,
        y2: geometry[pole].y,
        class: "plot-guide"
      }));
    });

    var labels = [
      { pole: "clarity", anchor: "middle", x: geometry.clarity.x, y: geometry.clarity.y - 18 },
      { pole: "word", anchor: "middle", x: geometry.word.x, y: geometry.word.y + 28 },
      { pole: "mysticism", anchor: "middle", x: geometry.mysticism.x, y: geometry.mysticism.y + 28 }
    ];
    labels.forEach(function (label) {
      var text = svgEl("text", {
        x: label.x,
        y: label.y,
        "text-anchor": label.anchor,
        class: "plot-label plot-label-" + label.pole
      });
      text.textContent = names[label.pole];
      svg.appendChild(text);
    });

    svg.appendChild(svgEl("circle", {
      cx: point.x,
      cy: point.y,
      r: 13,
      class: "plot-halo"
    }));
    var dot = svgEl("circle", {
      id: "result-dot",
      cx: point.x,
      cy: point.y,
      r: 7,
      class: "plot-dot",
      "data-x": point.x,
      "data-y": point.y
    });
    svg.appendChild(dot);
    return svg;
  }


  document.addEventListener("themechange", function () {
    if (state.screen !== "result") return;
    var existing = app.querySelector(".plot");
    if (!existing) return;
    try {
      var result = Score.scoreAnswers(quiz.questions, state.answers);
      var next = renderPlot(result);
      existing.parentNode.replaceChild(next, existing);
    } catch (error) {}
  });

  window.addEventListener("hashchange", function () {
    var hashResult = /^#r=/.test(location.hash);
    var decoded = hashResult ? Score.decodeLocation(location.hash, "", quiz.questions) : null;
    if (decoded) {
      state = {
        screen: "result",
        index: quiz.questions.length - 1,
        answers: decoded
      };
    } else if (hashResult || (!location.hash && state.screen === "result")) {
      state = blankState("intro");
    } else {
      return;
    }
    render();
    window.scrollTo(0, 0);
  });

  window.addEventListener("popstate", function (event) {
    if (!event.state || !event.state.screen || !event.state.answers) return;
    state = {
      screen: event.state.screen,
      index: event.state.index || 0,
      answers: event.state.answers.slice()
    };
    render();
    window.scrollTo(0, 0);
    focusHeading();
  });

  var restored = Score.decodeLocation(location.hash, location.search, quiz.questions);
  if (restored) {
    state = { screen: "result", index: quiz.questions.length - 1, answers: restored };
  }
  commit(state, "replaceState", false);
})();
