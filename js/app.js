
/* =========================================================
   THE STAR ATLAS — INTERACTION ENGINE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const DATA = window.ATLAS_DATA;

  if (!DATA) {
    console.error("Star Atlas data was not loaded.");
    return;
  }

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  /* -------------------------------------------------------
     MOBILE NAVIGATION
  ------------------------------------------------------- */

  const menuToggle = $("#menuToggle");
  const primaryNav = $("#primaryNav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  $$("#primaryNav a").forEach(link => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  /* -------------------------------------------------------
     SEARCH SYSTEM
  ------------------------------------------------------- */

  const searchOpen = $("#searchOpen");
  const searchClose = $("#searchClose");
  const searchPanel = $("#searchPanel");
  const searchInput = $("#atlasSearch");
  const searchResults = $("#searchResults");

  const searchIndex = [];

  Object.entries(DATA.planets).forEach(([key, planet]) => {
    searchIndex.push({
      title: planet.name,
      category: planet.category,
      description: planet.subtitle,
      type: "planet",
      key
    });
  });

  Object.entries(DATA.topics).forEach(([key, topic]) => {
    searchIndex.push({
      title: topic.name,
      category: topic.category,
      description: topic.overview.slice(0, 130) + "...",
      type: "topic",
      key
    });
  });

  function openSearch() {
    searchPanel.hidden = false;
    searchInput?.focus();
  }

  function closeSearch() {
    searchPanel.hidden = true;
  }

  searchOpen?.addEventListener("click", openSearch);
  searchClose?.addEventListener("click", closeSearch);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeSearch();
      closeModal();
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      event.key.toLowerCase() === "k"
    ) {
      event.preventDefault();
      openSearch();
    }
  });

  function renderSearchResults(query) {
    if (!searchResults) return;

    const cleanQuery = query.trim().toLowerCase();

    if (!cleanQuery) {
      searchResults.innerHTML =
        "<p class='science-note'>Search for planets, stars, black holes, galaxies and more.</p>";
      return;
    }

    const matches = searchIndex.filter(item => {
      return (
        item.title.toLowerCase().includes(cleanQuery) ||
        item.category.toLowerCase().includes(cleanQuery) ||
        item.description.toLowerCase().includes(cleanQuery)
      );
    }).slice(0, 10);

    if (!matches.length) {
      searchResults.innerHTML =
        "<p class='science-note'>No matching discoveries found. Try another search.</p>";
      return;
    }

    searchResults.replaceChildren();

    matches.forEach(item => {
      const button = document.createElement("button");

      button.className = "search-result";
      button.type = "button";

      const title = document.createElement("strong");
      title.textContent = item.title;

      const detail = document.createElement("span");
      detail.textContent = ` — ${item.category}`;

      button.append(title, detail);

      button.addEventListener("click", () => {
        if (item.type === "planet") {
          openTopic(item.key, "planet");
        } else {
          openTopic(item.key, "topic");
        }

        closeSearch();
      });

      searchResults.appendChild(button);
    });
  }

  searchInput?.addEventListener("input", event => {
    renderSearchResults(event.target.value);
  });

  /* -------------------------------------------------------
     TOPIC READER MODAL
  ------------------------------------------------------- */

  const topicModal = $("#topicModal");
  const modalTitle = $("#modalTitle");
  const modalEyebrow = $("#modalEyebrow");
  const modalBody = $("#modalBody");
  const modalClose = $("#modalClose");

  let previousFocus = null;

  function addTextElement(parent, tag, text, className = "") {
    const element = document.createElement(tag);
    element.textContent = text;

    if (className) {
      element.className = className;
    }

    parent.appendChild(element);
    return element;
  }

  function openTopic(key, type = "topic") {
    const collection = type === "planet" ? DATA.planets : DATA.topics;
    const item = collection[key];

    if (!item || !topicModal) return;

    previousFocus = document.activeElement;

    modalTitle.textContent = item.name;
    modalEyebrow.textContent =
      `${item.category} / STAR ATLAS FIELD GUIDE`;

    modalBody.replaceChildren();

    addTextElement(modalBody, "p", item.subtitle || item.overview);

    addTextElement(
      modalBody,
      "h3",
      "Introduction"
    );

    addTextElement(
      modalBody,
      "p",
      item.overview
    );

    item.sections.forEach(section => {
      addTextElement(
        modalBody,
        "h3",
        section.title
      );

      addTextElement(
        modalBody,
        "p",
        section.text
      );
    });

    const factBox = document.createElement("div");
    factBox.className = "modal-fact";

    addTextElement(
      factBox,
      "strong",
      "✦ DID YOU KNOW?"
    );

    addTextElement(
      factBox,
      "p",
      item.fact
    );

    modalBody.appendChild(factBox);

    const sourceHeading = addTextElement(
      modalBody,
      "h3",
      "Further reading"
    );

    const sourceList = document.createElement("ul");
    sourceList.style.paddingLeft = "22px";
    sourceList.style.color = "var(--muted)";
    sourceList.style.fontSize = "12px";

    (item.sources || []).forEach(source => {
      addTextElement(sourceList, "li", source);
    });

    modalBody.append(sourceHeading, sourceList);

    topicModal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose?.focus();
  }

  function closeModal() {
    if (!topicModal || topicModal.hidden) return;

    topicModal.hidden = true;
    document.body.classList.remove("modal-open");

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  modalClose?.addEventListener("click", closeModal);

  topicModal?.addEventListener("click", event => {
    if (event.target.matches("[data-close-modal]")) {
      closeModal();
    }
  });

  $$("[data-open-topic]").forEach(button => {
    button.addEventListener("click", () => {
      const key = button.dataset.openTopic;
      openTopic(key, "planet");
    });
  });

  /* -------------------------------------------------------
     PLANET CARD DETAILS
  ------------------------------------------------------- */

  $$(".planet-card").forEach(card => {
    card.addEventListener("dblclick", () => {
      const planet = card.dataset.planet?.toLowerCase();

      if (planet && DATA.planets[planet]) {
        openTopic(planet, "planet");
      }
    });
  });

  /* -------------------------------------------------------
     EXTRA FACT GENERATOR
  ------------------------------------------------------- */

  const moreFactsButton = $("#moreFacts");
  const factReveal = $("#factReveal");

  let previousFactIndex = -1;

  moreFactsButton?.addEventListener("click", () => {
    const facts = DATA.extraFacts;

    if (!facts.length) return;

    let index;

    do {
      index = Math.floor(Math.random() * facts.length);
    } while (
      facts.length > 1 &&
      index === previousFactIndex
    );

    previousFactIndex = index;

    factReveal.textContent = `✦ ${facts[index]}`;
  });

  /* -------------------------------------------------------
     QUIZ ENGINE
  ------------------------------------------------------- */

  const quizQuestion = $("#quizQuestion");
  const quizOptions = $("#quizOptions");
  const quizFeedback = $("#quizFeedback");
  const quizProgress = $("#quizProgress");
  const quizProgressBar = $("#quizProgressBar");
  const nextQuestion = $("#nextQuestion");

  let currentQuestion = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const question = DATA.quiz[currentQuestion];

    if (!question) {
      showQuizResults();
      return;
    }

    answered = false;

    quizQuestion.textContent = question.question;

    quizProgress.textContent =
      `QUESTION ${currentQuestion + 1} OF ${DATA.quiz.length}`;

    quizProgressBar.style.width =
      `${(currentQuestion / DATA.quiz.length) * 100}%`;

    quizFeedback.textContent = "";
    nextQuestion.disabled = true;
    nextQuestion.textContent = "Next question →";

    quizOptions.replaceChildren();

    question.options.forEach(option => {
      const button = document.createElement("button");

      button.className = "quiz-option";
      button.type = "button";
      button.textContent = option;

      button.addEventListener("click", () => {
        selectAnswer(button, option, question);
      });

      quizOptions.appendChild(button);
    });
  }

  function selectAnswer(selectedButton, selectedAnswer, question) {
    if (answered) return;

    answered = true;

    const isCorrect = selectedAnswer === question.answer;

    if (isCorrect) {
      score++;
      selectedButton.classList.add("correct");
      quizFeedback.textContent = `Correct! ${question.explanation}`;
    } else {
      selectedButton.classList.add("incorrect");
      quizFeedback.textContent =
        `Not quite. The answer is ${question.answer}. ${question.explanation}`;
    }

    $$(".quiz-option", quizOptions).forEach(button => {
      button.disabled = true;

      if (button.textContent === question.answer) {
        button.classList.add("correct");
      }
    });

    nextQuestion.disabled = false;

    nextQuestion.textContent =
      currentQuestion === DATA.quiz.length - 1
        ? "See my results →"
        : "Next question →";
  }

  function showQuizResults() {
    quizProgress.textContent = "MISSION COMPLETE";
    quizProgressBar.style.width = "100%";

    quizQuestion.textContent = "Your cosmic mission is complete!";

    quizOptions.replaceChildren();

    const result = document.createElement("p");

    result.className = "quiz-result";
    result.style.fontSize = "22px";
    result.style.color = "var(--gold)";
    result.style.margin = "20px 0";

    result.textContent =
      `You scored ${score} out of ${DATA.quiz.length}.`;

    quizOptions.appendChild(result);

    quizFeedback.textContent =
      score === DATA.quiz.length
        ? "Perfect mission! You mastered every question."
        : score >= DATA.quiz.length / 2
          ? "Great work! Keep exploring and expanding your knowledge."
          : "Every explorer starts somewhere. Revisit the chapters and try again.";

    nextQuestion.disabled = false;
    nextQuestion.textContent = "Try again ↻";
    nextQuestion.dataset.restart = "true";
  }

  nextQuestion?.addEventListener("click", () => {
    if (nextQuestion.dataset.restart === "true") {
      currentQuestion = 0;
      score = 0;
      delete nextQuestion.dataset.restart;
      renderQuestion();
      return;
    }

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion >= DATA.quiz.length) {
      showQuizResults();
    } else {
      renderQuestion();
    }
  });

  if (quizQuestion && quizOptions && nextQuestion) {
    renderQuestion();
  }

  /* -------------------------------------------------------
     SCROLL TO TOP
  ------------------------------------------------------- */

  const backToTop = $("#backToTop");

  function updateBackToTop() {
    backToTop?.classList.toggle(
      "visible",
      window.scrollY > 500
    );
  }

  window.addEventListener("scroll", updateBackToTop, {
    passive: true
  });

  updateBackToTop();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  /* -------------------------------------------------------
     FOOTER YEAR
  ------------------------------------------------------- */

  const currentYear = $("#currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------
     ACTIVE NAVIGATION HIGHLIGHT
  ------------------------------------------------------- */

  const navLinks = $$("#primaryNav a");

  const sections = navLinks
    .map(link => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {
          link.classList.remove("active");
        });

        const active = sections.find(
          item => item.target === entry.target
        );

        active?.link.classList.add("active");
      });
    }, {
      rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => {
      observer.observe(section.target);
    });
  }

  /* -------------------------------------------------------
     CHARACTER GUIDE INTERACTION
  ------------------------------------------------------- */

  const characterGuides = {
    aria: {
      name: "Aria",
      subject: "Cosmology",
      message: "Let's travel through cosmic history. When you observe a distant galaxy, you're receiving light that began its journey long ago."
    },
    orion: {
      name: "Orion",
      subject: "Stellar physics",
      message: "Stars are not simply glowing balls of fire. They are enormous spheres of plasma powered by nuclear processes in their interiors."
    },
    nova: {
      name: "Nova",
      subject: "Planetary science",
      message: "Every planet has a different geological and atmospheric story. Compare worlds carefully before assuming they behave like Earth."
    },
    zenith: {
      name: "Zenith",
      subject: "Extreme astrophysics",
      message: "Black holes and neutron stars help us test physics under extraordinary conditions. Their discoveries often challenge our intuition."
    },
    lyra: {
      name: "Lyra",
      subject: "Observational astronomy",
      message: "The stars in a constellation may look close together from Earth, but they can be separated by enormous distances."
    },
    pixel: {
      name: "Pixel",
      subject: "Astronomy technology",
      message: "Astronomers learn about distant objects by analysing light, radio signals, spectra and other forms of measurable evidence."
    }
  };

  $$(".character-card").forEach(card => {
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute(
      "aria-label",
      `Meet ${card.querySelector("h3")?.textContent || "guide"}`
    );

    const activate = () => {
      const key = [...card.classList]
        .find(className => className.startsWith("character-"))
        ?.replace("character-", "");

      const guide = characterGuides[key];

      if (!guide) return;

      openGuide(guide);
    };

    card.addEventListener("click", activate);

    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
  });

  function openGuide(guide) {
    if (!topicModal) return;

    previousFocus = document.activeElement;

    modalEyebrow.textContent =
      `MEET YOUR GUIDE / ${guide.subject.toUpperCase()}`;

    modalTitle.textContent = guide.name;

    modalBody.replaceChildren();

    addTextElement(
      modalBody,
      "h3",
      "Your cosmic guide says:"
    );

    addTextElement(
      modalBody,
      "p",
      guide.message
    );

    addTextElement(
      modalBody,
      "p",
      "Continue exploring the Star Atlas to learn more about this subject."
    );

    topicModal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose?.focus();
  }

  /* -------------------------------------------------------
     SIMPLE READING PROGRESS
  ------------------------------------------------------- */

  const allSections = $$("main section[id]");
  const viewedSections = new Set();

  if ("IntersectionObserver" in window) {
    const progressObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          viewedSections.add(entry.target.id);
        }
      });
    }, {
      threshold: 0.35
    });

    allSections.forEach(section => {
      progressObserver.observe(section);
    });
  }

  window.StarAtlas = {
    openTopic,
    openSearch,
    closeSearch,
    getVisitedSections: () => [...viewedSections],
    getQuizScore: () => score
  };

  console.info("THE STAR ATLAS has successfully loaded.");
});
