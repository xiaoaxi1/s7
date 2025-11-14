// 导航栏移动端展开
const navToggle = document.getElementById("navToggle");
const navbar = document.querySelector(".navbar");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
  });
}

// 滚动时的渐入动画
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

// 按钮动态效果：高亮科研方向卡片
const highlightBtn = document.getElementById("highlightResearch");
const researchSection = document.getElementById("research");

if (highlightBtn && researchSection) {
  highlightBtn.addEventListener("click", () => {
    researchSection.classList.add("pulse-highlight");
    setTimeout(() => {
      researchSection.classList.remove("pulse-highlight");
    }, 1200);
    researchSection.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}
