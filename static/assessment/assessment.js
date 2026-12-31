(function () {
  "use strict";

  const storageKey = "uc-ospo-playbook-sustainability-assessment-v1";
  const choices = [
    { value: 2, label: "Yes, consistently" },
    { value: 1, label: "Partly, or we are working on it" },
    { value: 0, label: "Not yet" },
  ];
  const facets = [
    {
      id: "discoverability",
      title: "Discoverability",
      href: "../facet1/findability/",
      page: "Findability",
      action: "Make your project's purpose, documentation, and citation easy for people to find and use.",
    },
    {
      id: "funding",
      title: "Funding",
      href: "../facet2/institutional_support/",
      page: "Institutional support",
      action: "Map the people, institutions, and funding models that could support maintenance over time.",
    },
    {
      id: "community",
      title: "Community",
      href: "../facet3/communication/",
      page: "Communication",
      action: "Set clear communication expectations and make it easier for people to participate.",
    },
    {
      id: "product-design",
      title: "Product design",
      href: "../facet4/codebase/",
      page: "Designing an open codebase",
      action: "Reduce the knowledge and setup needed to understand, use, and maintain the project.",
    },
  ];
  const questions = [
    { id: "d1", facet: "discoverability", text: "Can a newcomer quickly tell what your project does and who it is for?" },
    { id: "d2", facet: "discoverability", text: "Can users find clear, current instructions for getting started and using the project?" },
    { id: "d3", facet: "discoverability", text: "Does the project make its authorship and preferred software citation clear?" },
    { id: "f1", facet: "funding", text: "Do you have a realistic plan for maintaining the project after its current funding or staff time ends?" },
    { id: "f2", facet: "funding", text: "Have you explored more than one suitable source of ongoing support, such as grants, gifts, or institutional support?" },
    { id: "f3", facet: "funding", text: "Do you know which campus or institutional offices to consult about funding, ownership, or licensing decisions?" },
    { id: "c1", facet: "community", text: "Can people contribute in ways that fit their skills, including non-code contributions where appropriate?" },
    { id: "c2", facet: "community", text: "Are communication channels and expectations for responding to questions or concerns clear?" },
    { id: "c3", facet: "community", text: "Are project roles, decision-making, and plans for sharing responsibility understood by the team?" },
    { id: "p1", facet: "product-design", text: "Can someone outside the original team install, run, or otherwise use the project from its documentation?" },
    { id: "p2", facet: "product-design", text: "Are the steps for proposing and reviewing a change clear to potential contributors?" },
    { id: "p3", facet: "product-design", text: "Can another team member understand the project structure and take on routine maintenance?" },
  ];

  const form = document.getElementById("sustainability-assessment-form");
  const questionContainer = document.getElementById("assessment-questions");
  const progressText = document.getElementById("assessment-progress");
  const progressBar = document.getElementById("assessment-progress-bar");
  const storageNote = document.getElementById("assessment-storage-note");
  const results = document.getElementById("assessment-results");
  const summary = document.getElementById("assessment-summary");
  const facetResults = document.getElementById("assessment-facet-results");
  const nextSteps = document.getElementById("assessment-next-steps");
  let answers = {};
  let storageAvailable = true;

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderQuestions() {
    facets.forEach(function (facet) {
      const section = createElement("section", "assessment-facet");
      const heading = createElement("h2", "", facet.title);
      const headingId = "assessment-facet-" + facet.id;
      heading.id = headingId;
      section.setAttribute("aria-labelledby", headingId);
      section.appendChild(heading);

      questions.filter(function (question) {
        return question.facet === facet.id;
      }).forEach(function (question) {
        const fieldset = createElement("fieldset", "assessment-question");
        const legend = createElement("legend", "", question.text);
        fieldset.appendChild(legend);

        choices.forEach(function (choice) {
          const label = createElement("label", "assessment-answer");
          const input = document.createElement("input");
          input.type = "radio";
          input.name = question.id;
          input.value = String(choice.value);
          input.required = true;
          if (answers[question.id] === choice.value) input.checked = true;
          label.appendChild(input);
          label.appendChild(document.createTextNode(choice.label));
          fieldset.appendChild(label);
        });

        section.appendChild(fieldset);
      });
      questionContainer.appendChild(section);
    });
  }

  function updateProgress() {
    const answered = questions.filter(function (question) {
      return Object.prototype.hasOwnProperty.call(answers, question.id);
    }).length;
    progressText.textContent = answered + " of " + questions.length + " questions answered";
    progressBar.value = answered;
  }

  function loadAnswers() {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Saved answers are not in the expected format.");
      }
      questions.forEach(function (question) {
        const value = parsed[question.id];
        if (choices.some(function (choice) { return choice.value === value; })) {
          answers[question.id] = value;
        }
      });
    } catch (error) {
      storageAvailable = false;
      storageNote.textContent = "Saved answers could not be loaded. You can still complete the assessment; responses will remain only until you leave this page.";
    }
  }

  function saveAnswers() {
    if (!storageAvailable) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(answers));
      storageNote.textContent = "Your responses are saved in this browser only.";
    } catch (error) {
      storageAvailable = false;
      storageNote.textContent = "This browser could not save your responses. They will remain only until you leave this page.";
    }
  }

  function getFacetScores() {
    return facets.map(function (facet) {
      const facetQuestions = questions.filter(function (question) {
        return question.facet === facet.id;
      });
      const points = facetQuestions.reduce(function (total, question) {
        return total + answers[question.id];
      }, 0);
      return Object.assign({}, facet, {
        score: Math.round((points / (facetQuestions.length * 2)) * 100),
      });
    });
  }

  function scoreLabel(score) {
    if (score >= 80) return "Strong foundation";
    if (score >= 50) return "Building momentum";
    return "Start here";
  }

  function renderResults() {
    const scores = getFacetScores();
    const priorities = scores.slice().sort(function (first, second) {
      return first.score - second.score;
    });
    summary.textContent = "Use your lowest-scoring areas as a starting point, not a ranking. Every project has different goals and constraints.";
    facetResults.replaceChildren();
    nextSteps.replaceChildren();

    priorities.forEach(function (facet, index) {
      const card = createElement("article", "assessment-result-card");
      const title = createElement("h3", "", facet.title);
      const score = createElement("p", "assessment-score", facet.score + "% — " + scoreLabel(facet.score));
      const track = createElement("div", "assessment-score-track");
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-label", facet.title + " assessment");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(facet.score));
      const fill = createElement("div", "assessment-score-fill");
      fill.style.width = facet.score + "%";
      track.appendChild(fill);
      const link = createElement("a", "", "Explore " + facet.page);
      link.href = facet.href;
      card.appendChild(title);
      card.appendChild(score);
      card.appendChild(track);
      card.appendChild(link);
      facetResults.appendChild(card);

      if (index < 2) {
        const item = createElement("li", "assessment-next-step", facet.action + " ");
        const actionLink = createElement("a", "", "Start with " + facet.page + ".");
        actionLink.href = facet.href;
        item.appendChild(actionLink);
        nextSteps.appendChild(item);
      }
    });

    results.hidden = false;
    results.focus();
  }

  function downloadSummary() {
    const scores = getFacetScores().slice().sort(function (first, second) {
      return first.score - second.score;
    });
    const lines = [
      "# Sustainability self-assessment",
      "",
      "Completed: " + new Date().toLocaleDateString(),
      "",
      "This reflection is a starting point for discussion, not a formal evaluation.",
      "Responses are stored in your browser and are not sent to a server.",
      "",
      "## Facet results",
      "",
    ];

    scores.forEach(function (facet) {
      lines.push("- **" + facet.title + ":** " + facet.score + "% — " + scoreLabel(facet.score) + " ([Read " + facet.page + "](" + new URL(facet.href, window.location.href).href + "))");
    });
    lines.push("", "## Responses", "");
    questions.forEach(function (question) {
      const choice = choices.find(function (item) {
        return item.value === answers[question.id];
      });
      const facet = facets.find(function (item) {
        return item.id === question.facet;
      });
      lines.push("- **" + facet.title + ":** " + question.text + " — " + choice.label);
    });
    lines.push("", "## Suggested next steps", "");
    scores.slice(0, 2).forEach(function (facet) {
      lines.push("- " + facet.action + " [Start with " + facet.page + "](" + new URL(facet.href, window.location.href).href + ").");
    });

    const blob = new Blob([lines.join("\n") + "\n"], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "sustainability-assessment.md";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  loadAnswers();
  renderQuestions();
  updateProgress();

  form.addEventListener("change", function (event) {
    const input = event.target;
    if (input.type !== "radio") return;
    answers[input.name] = Number(input.value);
    saveAnswers();
    updateProgress();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    renderResults();
  });

  document.getElementById("assessment-clear").addEventListener("click", function () {
    answers = {};
    form.reset();
    results.hidden = true;
    updateProgress();
    try {
      window.localStorage.removeItem(storageKey);
      storageAvailable = true;
      storageNote.textContent = "Your responses have been cleared from this browser.";
    } catch (error) {
      storageAvailable = false;
      storageNote.textContent = "The browser could not clear saved responses. You can remove them in your browser's site storage settings.";
    }
  });

  document.getElementById("assessment-download").addEventListener("click", downloadSummary);
})();
