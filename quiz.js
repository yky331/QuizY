(() => {
  "use strict";

  const config = window.quizConfig ?? {
    questions: window.physicsQuestions,
    figuresDirectory: "",
    bookPath: "../LIVROS/USF_EAD_F%C3%ADsica_aplicada_Completo.pdf",
    bookLabel: "Física Aplicada (USF, 2023)",
    noteLabel: "Observação de Física"
  };
  const bank = config.questions.filter(question => !question.pending);
  const incomplete = config.questions.filter(question => question.pending);
  const byId = id => document.getElementById(id);
  const form = byId("setup");
  const topic = byId("topic");
  const limit = byId("limit");
  const list = byId("questions");
  const empty = byId("empty");
  const result = byId("result");
  const filters = [...document.querySelectorAll("[data-filter]")];
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const grading = {
    true: {
      note: "Correção pelo gabarito da avaliação",
      label: "Gabarito do material",
      match: "Resposta de acordo com o gabarito do material.",
      reference: "O gabarito do material"
    },
    provided: {
      note: "Correção pela resposta indicada para o treino",
      label: "Resposta indicada para o treino",
      match: "Resposta de acordo com a indicada para o treino.",
      reference: "A correção do treino"
    },
    inferred: {
      note: "Correção pela resposta inferida da apostila",
      label: "Resposta inferida da apostila",
      match: "Resposta de acordo com a leitura da apostila.",
      reference: "A leitura da apostila"
    }
  };
  let session = [];
  let filter = "all";

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function shuffled(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }

  function availableQuestions() {
    return topic.value ? bank.filter(question => question.topic === topic.value) : bank;
  }

  function updateLimit() {
    limit.max = availableQuestions().length;
    limit.value = limit.max;
  }

  function startSession(event) {
    event?.preventDefault();
    const pool = availableQuestions();
    const ordered = byId("shuffle-questions").checked ? shuffled(pool) : pool;
    session = ordered.slice(0, limit.valueAsNumber).map(question => {
      const options = question.options.map((text, index) => ({ text, index }));
      return {
        question,
        options: byId("shuffle-options").checked ? shuffled(options) : options,
        answer: null
      };
    });

    list.replaceChildren(...session.map(createQuestion));
    setFilter("all");
    updateProgress();
  }

  function createResolution(question) {
    const { principle, formula, steps, book, note } = question.solution;
    const resolution = element("details", "resolution");
    resolution.hidden = !question.pending;
    const hasAnswer = Number.isInteger(question.answer) && question.options[question.answer] != null;
    let summary = "Ver resolução passo a passo";
    if (question.pending) summary = hasAnswer ? "Ver análise e gabarito registrado" : "Ver análise";
    resolution.append(
      element("summary", "", summary),
      element("p", "principle", principle)
    );

    if (formula) {
      resolution.append(
        element("h3", "solution-label", "Fórmula ou relação usada"),
        element("p", "formula", formula)
      );
    }

    if (steps?.length) {
      const walkthrough = element("ol", "steps");
      walkthrough.append(...steps.map(step => element("li", "", step)));
      resolution.append(element("h3", "solution-label", "Passo a passo"), walkthrough);
    }
    if (hasAnswer) {
      const answer = element("p", "solution-answer");
      const label = question.pending ? "Gabarito do material" : (grading[question.materialKey]?.label ?? "Resposta");
      answer.append(element("strong", "", label));
      if (question.codeOptions) {
        answer.append(element("code", "option-code", question.options[question.answer]));
      } else {
        answer.append(" " + question.options[question.answer]);
      }
      resolution.append(answer);
    }
    if (note) {
      resolution.append(
        element("h3", "solution-label", config.noteLabel),
        element("p", "physics-note", note)
      );
    }
    if (book) {
      const [first, last] = book.pages;
      const pageLabel = last ? `pp. ${first}–${last}` : `p. ${first}`;
      const reference = element("p", "source");
      const citation = `${config.bookLabel} · ${pageLabel}`;
      if (window.location.protocol === "file:" && config.bookPath) {
        const link = element("a", "", citation);
        link.href = `${config.bookPath}#page=${first + 1}`;
        link.target = "_blank";
        link.rel = "noopener";
        reference.append(link);
      } else {
        reference.append(citation);
      }
      reference.append(" · " + book.section);
      resolution.append(reference);
    }
    const source = element("p", "source", "Origem da questão · " + question.source);
    if (question.sourceImage) {
      const link = element("a", "", "Abrir captura original");
      link.href = config.figuresDirectory + question.sourceImage;
      link.target = "_blank";
      link.rel = "noopener";
      source.append(" · ", link);
    }
    resolution.append(source);
    return resolution;
  }

  function optionText(question, text, index) {
    const figure = question.optionFigures?.[index];
    if (figure) {
      const image = element("img", "option-figure");
      image.src = config.figuresDirectory + figure.file;
      image.alt = text;
      image.width = figure.width;
      image.height = figure.height;
      image.loading = "lazy";
      return image;
    }
    return question.codeOptions ? element("code", "option-code", text) : element("span", "", text);
  }

  function createQuestion(entry, index) {
    const question = entry.question;
    const grade = grading[question.materialKey];
    const card = element("article", "question");
    const topicLabel = element("span", "topic", question.topic);
    const heading = element(question.pending ? "h3" : "h2", "question-heading", question.pending || `Questão ${index + 1}`);
    heading.id = `heading-${question.id}`;
    card.setAttribute("aria-labelledby", heading.id);
    card.append(topicLabel, heading);
    if (grade) {
      card.append(element("p", "grading-note", grade.note));
    }
    if (question.stem) card.append(element("p", "stem", question.stem));
    if (question.stemNotice) card.append(element("p", "grading-note", question.stemNotice));

    for (const [position, figure] of (question.figures ?? []).entries()) {
      const block = element("figure");
      const link = element("a");
      link.href = config.figuresDirectory + figure.file;
      link.target = "_blank";
      link.rel = "noopener";
      const image = element("img");
      image.src = link.href;
      image.alt = figure.alt;
      image.width = figure.width;
      image.height = figure.height;
      image.loading = "lazy";
      link.append(image);
      const caption = element("figcaption", "", "Selecione a figura para ampliar em outra aba.");
      caption.id = `figure-${question.id}-${position + 1}`;
      link.setAttribute("aria-describedby", caption.id);
      block.append(link, caption);
      card.append(block);
      if (figure.following) card.append(element("p", "stem", figure.following));
    }
    if (question.code) {
      if (question.codeIntro) card.append(element("p", "stem", question.codeIntro));
      const block = element("pre", "quiz-code");
      block.append(element("code", "", question.code));
      card.append(block);
    }
    if (question.prompt) card.append(element("p", "stem", question.prompt));

    const resolution = createResolution(question);
    if (question.pending) {
      const choices = element("ul", "options pending-options");
      choices.setAttribute("aria-label", "Alternativas do material");
      choices.append(...question.options.map((text, index) => {
        const choice = element("li", "option");
        choice.append(element("span", "letter", letters[index] + "."), optionText(question, text, index));
        return choice;
      }));
      card.append(choices, resolution);
      return card;
    }

    const group = element("div", "options");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Alternativas");
    const feedback = element("p", "feedback");
    feedback.setAttribute("role", "status");

    const buttons = entry.options.map(({ text, index }, position) => {
      const button = element("button", "option");
      button.type = "button";
      button.append(
        element("span", "letter", letters[position] + "."),
        optionText(question, text ?? "Alternativa encoberta na imagem original.", index)
      );
      if (text === null) {
        button.disabled = true;
        button.classList.add("unavailable");
        return button;
      }
      button.addEventListener("click", () => {
        if (entry.answer !== null) return;
        entry.answer = entry.options[position].index;
        const correctPosition = entry.options.findIndex(option => option.index === question.answer);
        const correct = position === correctPosition;
        buttons.forEach((choice, choicePosition) => {
          choice.disabled = true;
          if (choicePosition === correctPosition) choice.classList.add("correct");
          if (!correct && choicePosition === position) choice.classList.add("wrong");
        });
        feedback.classList.add(correct ? "correct" : "wrong");
        if (grade) {
          feedback.textContent = correct
            ? grade.match
            : `${grade.reference} indica a alternativa ${letters[correctPosition]}.`;
        } else {
          feedback.textContent = correct
            ? "Resposta correta."
            : `Resposta incorreta. A alternativa correta é ${letters[correctPosition]}.`;
        }
        resolution.hidden = false;
        resolution.open = true;
        if (filter === "pending") {
          setFilter("all");
        }
        resolution.querySelector("summary").focus({ preventScroll: true });
        updateProgress();
      });
      return button;
    });

    group.append(...buttons);
    card.append(group, feedback, resolution);
    entry.card = card;
    return card;
  }

  function updateProgress() {
    const answered = session.filter(entry => entry.answer !== null).length;
    const correct = session.filter(entry => entry.answer === entry.question.answer).length;
    const progress = byId("progress");
    progress.max = session.length;
    progress.value = answered;
    byId("progress-label").textContent = `${answered} de ${session.length} respondidas`;
    byId("score").textContent = `Acertos: ${correct} · Erros: ${answered - correct}`;
    result.hidden = answered !== session.length;
    if (!result.hidden) {
      const percent = Math.round(correct / session.length * 100);
      byId("result-text").textContent = `Você acertou ${correct} de ${session.length} questões (${percent}%).`;
    }
  }

  function setFilter(value) {
    filter = value;
    filters.forEach(button => button.setAttribute("aria-pressed", button.dataset.filter === value));
    let visible = 0;
    for (const entry of session) {
      const pending = entry.answer === null;
      const wrong = !pending && entry.answer !== entry.question.answer;
      entry.card.hidden = value !== "all" && (value === "pending" ? !pending : !wrong);
      if (!entry.card.hidden) visible++;
    }
    empty.hidden = visible !== 0;
    empty.textContent = value === "pending" ? "Todas as questões foram respondidas." : "Nenhuma resposta incorreta.";
  }

  for (const name of new Set(bank.map(question => question.topic))) topic.add(new Option(name, name));
  topic.addEventListener("change", updateLimit);
  filters.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
  form.addEventListener("submit", startSession);
  byId("reset").addEventListener("click", () => {
    for (const entry of session) {
      entry.answer = null;
    }
    list.replaceChildren(...session.map(createQuestion));
    setFilter("all");
    updateProgress();
  });
  if (incomplete.length) {
    byId("incomplete").append(...incomplete.map(question => createQuestion({ question })));
  }
  updateLimit();
  startSession();
  const linkedHeading = window.location?.hash?.slice(1);
  if (linkedHeading?.startsWith("heading-")) {
    byId(linkedHeading)?.scrollIntoView();
  }
})();