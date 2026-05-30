const surveyButtons = document.querySelectorAll(".survey-button");

surveyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const originalText = button.textContent.trim();
    button.textContent = "설문으로 이동 중...";

    window.setTimeout(() => {
      button.textContent = originalText;
    }, 1200);
  });
});
