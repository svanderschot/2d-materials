function render({ model, el }) {
  const answers = model.get("answers");
  const correctIndex = model.get("correctIndex");

  const container = document.createElement("div");
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  const answerList = document.createElement("div");
  const buttonHandlers = [];

  fieldset.style.border = "0";
  fieldset.style.margin = "0";
  fieldset.style.padding = "0";

  answerList.style.display = "flex";
  answerList.style.flexWrap = "wrap";
  answerList.style.gap = "0.5rem";
  answerList.style.marginBottom = "1rem";

  answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer;
    button.style.cursor = "pointer";
    button.style.border = "1.5px solid #ccc";
    button.style.padding = "0.5rem 0.75rem";
    button.style.borderRadius = "0.25rem";
    button.style.backgroundColor = "#fff";

    const onClick = () => {
      const isCorrect = index === correctIndex;
      const resultColor = isCorrect ? "#198754" : "#dc3545";
      button.style.backgroundColor = resultColor;
      button.style.borderColor = resultColor;
      button.style.color = "#fff";
      button.setAttribute(
        "aria-label",
        `${answer} (${isCorrect ? "correct" : "incorrect"})`,
      );

      if (isCorrect) {
        buttonHandlers.forEach(({ button: option }) => {
          option.disabled = true;
        });
      }
    };

    button.addEventListener("click", onClick);
    buttonHandlers.push({ button, onClick });
    answerList.appendChild(button);
  });

  fieldset.append(legend, answerList);
  container.appendChild(fieldset);
  el.appendChild(container);

  return () => {
    buttonHandlers.forEach(({ button, onClick }) => {
      button.removeEventListener("click", onClick);
    });
    container.remove();
  };
}

export default { render };