const orientationCopy = {
  vi: {
    hint: "Để xem rộng hơn, hãy xoay điện thoại ngang.",
    button: "↻ Xem ngang",
    fallback: "Nếu màn hình không tự xoay, hãy xoay điện thoại thủ công."
  },
  en: {
    hint: "Rotate your phone to landscape for a wider view.",
    button: "↻ Landscape",
    fallback: "If the screen does not rotate, turn your phone manually."
  },
  zh: {
    hint: "将手机横向旋转，以获得更宽的视图。",
    button: "↻ 横屏",
    fallback: "如果屏幕没有自动旋转，请手动旋转手机。"
  }
};

const orientationButton = document.querySelector(".orientation-lock");
const orientationHint = document.querySelector(".orientation-prompt p");
const orientationResult = document.querySelector(".orientation-result");

const isEmbedded = window.self !== window.top;

if (isEmbedded) {
  document.querySelector(".orientation-prompt")?.remove();
}

function getOrientationCopy() {
  const language = document.documentElement.lang.startsWith("zh")
    ? "zh"
    : orientationCopy[document.documentElement.lang] ? document.documentElement.lang : "vi";
  return orientationCopy[language];
}

function updateOrientationText() {
  const copy = getOrientationCopy();
  if (orientationHint) orientationHint.textContent = copy.hint;
  if (orientationButton) orientationButton.textContent = copy.button;
  if (orientationResult) orientationResult.textContent = "";
}

if (!isEmbedded) {
  updateOrientationText();
  new MutationObserver(updateOrientationText).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"]
  });

  orientationButton?.addEventListener("click", async () => {
    if (!screen.orientation || typeof screen.orientation.lock !== "function") {
      if (orientationResult) orientationResult.textContent = getOrientationCopy().fallback;
      return;
    }

    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
      await screen.orientation.lock("landscape");
    } catch (error) {
      if (orientationResult) orientationResult.textContent = getOrientationCopy().fallback;
    }
  });

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) screen.orientation?.unlock?.();
  });
}
