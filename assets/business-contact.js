(() => {
  const BUSINESS_INQUIRY_EMAIL = "contact@kimuraailab.com";
  const BUSINESS_LINE_URL = "https://lin.ee/6QQOmGI";
  const DEFAULT_SUBJECT = "Kimura AI Lab｜コンテンツ制作についての相談";

  document.querySelectorAll("[data-business-inquiry]").forEach((link) => {
    const subject = link.dataset.inquirySubject || DEFAULT_SUBJECT;
    const href = `mailto:${BUSINESS_INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}`;
    link.setAttribute("href", href);
    link.textContent = "メールで相談する";

    const container = link.parentNode;
    const hasLineLink = Array.from(container.querySelectorAll("a")).some(
      (item) => item.getAttribute("href") === BUSINESS_LINE_URL
    );

    if (!hasLineLink) {
      const lineLink = document.createElement("a");
      lineLink.className = "btn primary";
      lineLink.href = BUSINESS_LINE_URL;
      lineLink.target = "_blank";
      lineLink.rel = "noopener noreferrer";
      lineLink.setAttribute("aria-label", "Kimura AI LabのLINE公式アカウントを開く");
      lineLink.textContent = "LINEで相談する";

      container.insertBefore(lineLink, link);
    }
  });
})();
