/* ========================================
   Kanglinghui Grand Stage - Main JavaScript
   ======================================== */

document.addEventListener("DOMContentLoaded", function () {

  const projects = [
    {
      id: 1, title: "银铃甄选", category: "health", type: "健康康养",
      desc: "为中老年群体精选优质健康产品与生活服务，打造品质银发生活",
      image: "", bg: "linear-gradient(135deg, #2E7D53, #3D9A68)",
      highlights: ["精选产品", "品质保障", "线下体验", "贴心服务"],
      detail: "银铃甄选是康龄汇旗下专注于中老年品质生活的健康产品服务平台。我们严格筛选优质保健食品、养生日化产品及健康生活用品，所有产品仅做展示介绍，引导线下体验购买。",
      gallery: ["", ""]
    },
    {
      id: 2, title: "生态餐厅", category: "health", type: "健康康养",
      desc: "以生态食材为核心，打造健康营养的中老年膳食体验",
      image: "", bg: "linear-gradient(135deg, #D4662A, #E88040)",
      highlights: ["生态食材", "营养配餐", "健康膳食", "基地直供"],
      detail: "生态餐厅依托天河潭康养基地的生态资源优势，以绿色有机食材为基础，由专业营养师团队为中老年群体定制科学健康的膳食方案。",
      gallery: ["", ""]
    },
    {
      id: 3, title: "银龄婚恋", category: "entertainment", type: "文旅文娱",
      desc: "为中老年单身群体搭建真诚、温暖的婚恋交友平台",
      image: "", bg: "linear-gradient(135deg, #C9A84C, #DFC06A)",
      highlights: ["真诚交友", "线下活动", "情感关怀", "品质匹配"],
      detail: "银龄婚恋是康龄汇大舞台旗下的中老年婚恋交友服务品牌，通过线上线下相结合的方式，为中老年单身群体提供真诚、温暖、安全的婚恋交友平台。",
      gallery: ["", ""]
    },
    {
      id: 4, title: "社交文旅（康旅）", category: "entertainment", type: "文旅文娱",
      desc: "以社交为核心的旅居康养新方式，边旅行边交友",
      image: "", bg: "linear-gradient(135deg, #2E7D53, #1E5E3C)",
      highlights: ["康旅结合", "社交互动", "文化体验", "身心疗愈"],
      detail: "社交文旅（康旅）项目将旅游旅居与健康养生深度融合，以贵州丰富的自然生态和民族文化资源为依托，打造集休闲旅游、健康养生、社交互动于一体的新型旅居康养体验。",
      gallery: ["", ""]
    },
    {
      id: 5, title: "中老年修行疗愈", category: "health", type: "健康康养",
      desc: "融合中医养生、太极瑷伽、冑想静心为一体的身心疗愈课程",
      image: "", bg: "linear-gradient(135deg, #7B5EA7, #A07CC9)",
      highlights: ["中医养生", "太极瑷伽", "冑想静心", "身心平衡"],
      detail: "中老年修行疗愈项目整合传统中医养生智慧与现代身心疗愈方法，为中老年群体提供太极、瑷伽、冑想、中医养生等系统化课程。",
      gallery: ["", ""]
    },
    {
      id: 6, title: "众筹制农副业", category: "tourism", type: "文旅产业",
      desc: "以众筹模式连接城市与乡村，助力乡村振兴与健康食材直达",
      image: "", bg: "linear-gradient(135deg, #D4662A, #B8551E)",
      highlights: ["众筹模式", "助农增收", "健康食材", "城乡连接"],
      detail: "众筹制农副业项目通过创新的众筹模式，连接贵州乡村优质农副产品与城市中老年消费群体，既助力乡村振兴，又为会员提供绿色、生态、健康的原产地食材。",
      gallery: ["", ""]
    },
    {
      id: 7, title: "康养培训学校", category: "health", type: "健康康养",
      desc: "专业的中老年康养人才培训基地，培养康养服务专业人才",
      image: "", bg: "linear-gradient(135deg, #1A1A2E, #2D1F3D)",
      highlights: ["专业培训", "资质认证", "就业对接", "行业标准"],
      detail: "康养培训学校致力于培养具备专业康养服务技能的人才，课程涵盖老年照护、健康管理、中医理疗、营养膳食等方向。",
      gallery: ["", ""]
    },
    {
      id: 8, title: "文化宣传片制作", category: "film", type: "影业传媒",
      desc: "企业宣传片、文化活动纪录片、文旅短视频等影视制作服务",
      image: "", bg: "linear-gradient(135deg, #C9A84C, #B89530)",
      highlights: ["影视制作", "文化传播", "品牌宣传", "创意策划"],
      detail: "康龄汇影业专注于影视拍摄制作领域，为企业提供品牌宣传片、文化活动纪录片、文旅短视频、专题片等全方位影视制作服务。",
      gallery: ["", ""]
    }
  ];

  var worksGrid = document.getElementById("worksGrid");
  function renderWorks(filter) {
    var filtered = filter === "all" ? projects : projects.filter(function(p) { return p.category === filter; });
    var html = "";
    for (var i = 0; i < filtered.length; i++) {
      var p = filtered[i];
      html += '<div class="work-card reveal" data-project-id="' + p.id + '"><div class="work-card-image" style="background: ' + p.bg + ';"></div><div class="work-card-overlay"><span class="work-card-category">' + p.type + '</span><h3 class="work-card-title">' + p.title + '</h3><p class="work-card-desc">' + p.desc + '</p></div></div>';
    }
    worksGrid.innerHTML = html;
    var cards = document.querySelectorAll(".work-card");
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener("click", function() {
        var id = parseInt(this.dataset.projectId);
        for (var j = 0; j < projects.length; j++) {
          if (projects[j].id === id) { openModal(projects[j]); break; }
        }
      });
    }
  }
  renderWorks("all");

  var filterBtns = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function() {
      var btns = document.querySelectorAll(".filter-btn");
      for (var b = 0; b < btns.length; b++) btns[b].classList.remove("active");
      this.classList.add("active");
      renderWorks(this.dataset.filter);
    });
  }

  var modalOverlay = document.getElementById("projectModal");
  var modalContent = document.getElementById("modalContent");
  var modalClose = document.getElementById("modalClose");

  function openModal(project) {
    var gHtml = "";
    for (var i = 0; i < project.gallery.length; i++) {
      gHtml += '<div class="modal-gallery-item" style="background: ' + project.bg + '; opacity: 0.5;"></div>';
    }
    var hHtml = "";
    for (var i = 0; i < project.highlights.length; i++) {
      hHtml += '<div class="modal-highlight"><h4>' + project.highlights[i] + '</h4><p>核心亮点</p></div>';
    }
    modalContent.innerHTML = '<div class="modal-hero" style="background: ' + project.bg + ';"><div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.3);font-size:48px;">' + project.title + '</div></div><span class="modal-category">' + project.type + '</span><h2>' + project.title + '</h2><p>' + project.detail + '</p><div class="modal-highlights">' + hHtml + '</div><div class="modal-gallery">' + gHtml + '</div>';
    modalOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalOverlay.classList.remove("open");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", function(e) { if (e.target === this) closeModal(); });
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeModal(); });

  var revealElements = document.querySelectorAll(".reveal");
  var revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() { entry.target.classList.add("visible"); }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  for (var i = 0; i < revealElements.length; i++) revealObserver.observe(revealElements[i]);

  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");
  var navOverlay = document.getElementById("navOverlay");

  function toggleMobileNav(open) {
    navMenu.classList.toggle("open", open);
    navOverlay.classList.toggle("show", open);
    navToggle.classList.toggle("active", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  navToggle.addEventListener("click", function() { toggleMobileNav(!navMenu.classList.contains("open")); });
  navOverlay.addEventListener("click", function() { toggleMobileNav(false); });
  var navLinks = navMenu.querySelectorAll("a");
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function() { toggleMobileNav(false); });
  }

  var navbar = document.getElementById("navbar");
  window.addEventListener("scroll", function() {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
    var sections = document.querySelectorAll("section[id]");
    var currentSection = "";
    sections.forEach(function(section) {
      var top = section.offsetTop - 120;
      var bot = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bot) currentSection = section.getAttribute("id");
    });
    var links = navMenu.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.remove("active");
      if (links[i].getAttribute("href") === "#" + currentSection) links[i].classList.add("active");
    }
  });

  var anchors = document.querySelectorAll("a[href^='#']");
  for (var i = 0; i < anchors.length; i++) {
    anchors[i].addEventListener("click", function(e) {
      var target = document.querySelector(this.getAttribute("href"));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
    });
  }

  // === 表单提交 - 实际API ===
  var formEndpoints = {
    registrationForm: { url: "/api/registration" },
    partnerForm: { url: "/api/partner" },
    contactForm: { url: "/api/contact" }
  };

  var formKeys = Object.keys(formEndpoints);
  for (var f = 0; f < formKeys.length; f++) {
    var formId = formKeys[f];
    var cfg = formEndpoints[formId];
    var form = document.getElementById(formId);
    if (!form) continue;
    form.addEventListener("submit", (function(formEl, cfg) {
      return async function(e) {
        e.preventDefault();
        var btn = this.querySelector(".form-submit");
        if (!btn) return;
        var origText = btn.textContent;
        var fd = new FormData(this);
        var data = {};
        fd.forEach(function(v, k) { data[k] = v; });
        btn.textContent = "提交中...";
        btn.disabled = true;
        try {
          var resp = await fetch(cfg.url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
          });
          var result = await resp.json();
          if (result.success) {
            btn.textContent = "✓ 提交成功";
            btn.style.background = "var(--color-secondary)";
            setTimeout(function() { btn.textContent = origText; btn.style.background = ""; formEl.reset(); btn.disabled = false; }, 2500);
          } else {
            btn.textContent = result.error || "提交失败";
            btn.style.background = "#e74c3c";
            setTimeout(function() { btn.textContent = origText; btn.style.background = ""; btn.disabled = false; }, 2500);
          }
        } catch(err) {
          btn.textContent = "网络错误";
          btn.style.background = "#e74c3c";
          setTimeout(function() { btn.textContent = origText; btn.style.background = ""; btn.disabled = false; }, 2500);
        }
      };
    })(form, cfg));
  }

  window.addEventListener("resize", function() { if (window.innerWidth > 1024) toggleMobileNav(false); });

  console.log("康龄汇大舞台网站加载完成");
});
