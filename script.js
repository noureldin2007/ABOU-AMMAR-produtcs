const PRODUCTS = [
      {
        id: "baladi-ghee",
        name: "سمن بلدي",
        desc: "سمن بلدي طبيعي بنوعي البقري والجاموسي، غني بالطعم والرائحة الأصيلة وجودة تليق بكل أكلة.",
        img: "assets/18_baladi_ghee.jpg"
      },
      {
        id: "low-salt",
        name: "ملح خفيف",
        desc: "جبنة بيضاء متماسكة بمذاق معتدل الملوحة ومتوازن، مناسبة لمحبي النكهة الخفيفة.",
        img: "assets/02_low_salt_cheese.jpg"
      },
      {
        id: "cheese-cream",
        name: "جبنة بالقشطة",
        desc: "مزيج غني يجمع بين نعومة الجبن الأبيض وكثافة القشطة، ليمنح مذاقًا مميزًا.",
        img: "assets/03_cheese_with_cream.jpg"
      },
      {
        id: "creamy-gold",
        name: "جبنة كريمي جولد",
        desc: "جبنة طبيعي بقوام ناعم وسهل الفرد، مثالية لوجبة الإفطار.",
        img: "assets/01_creamy_gold.jpg"
      },
      {
        id: "nesto-romi-1",
        name: "نستو رومي",
        desc: "معجون جبن رومي مطبوخ بمذاقه الغني وقوامه السهل الفرد.",
        img: "assets/05_nesto_romi_round.jpg"
      },
      {
        id: "nesto-romi-creamy",
        name: "نستو رومي كريمي",
        desc: "معجون جبن رومي مطبوخ، نفس الحجم بطعم أحلى وجودة أفضل.",
        img: "assets/04_nesto_romi_rect.jpg"
      },
      {
        id: "nesto-white-1",
        name: "نستو بيضة",
        desc: "نستو كلاسيك بقوام كريمي ناعم ومذاق مميز.",
        img: "assets/07_nesto_classic_round.jpg"
      },
      {
        id: "nesto-white-creamy",
        name: "نستو بيضة كريمي",
        desc: "معجون جبن مطبوخ بقوام كريمي، نفس الحجم بطعم أحلى وجودة أفضل.",
        img: "assets/06_nesto_classic_rect.jpg"
      },
      {
        id: "qishta-creamy",
        name: "القشطة البيضة الكريمي",
        desc: "قشطة بقوام غني وكثيف، تضيف لمسة شهية.",
        img: "assets/08_qishta.jpg"
      },
      {
        id: "qishta-white",
        name: "قشطة بيضة",
        desc: "قشطة بقوام غني وكثيف، تضيف لمسة شهية.",
        img: "assets/16_qishta_round_small.jpg"
      },
      {
        id: "yogurt",
        name: "الزبادي",
        desc: "زبادي طبيعي بطعم بسيط وقوام متماسك.",
        img: "assets/17_yogurt_large_150g.jpg"
      },
      {
        id: "rice-pudding",
        name: "الرز بلبن",
        desc: "حلى الأرز باللبن بقوام كريمي متوازن ومذاق غني، مناسب للتحلية في أي وقت.",
        img: "assets/11_rice_pudding.jpg"
      },
      {
        id: "baked-rice",
        name: "الرز بلبن الفرن",
        desc: "أرز بلبن بمذاق غني مع وجه ذهبي.",
        img: "assets/10_baked_rice.jpg"
      },
      {
        id: "custard",
        name: "الكاسترد",
        desc: "كاسترد ناعم بمذاق لذيذ، يقدم كتحلية باردة وخفيفة.",
        img: "assets/12_custard.jpg"
      },
      {
        id: "jelly-mahalabia",
        name: "جيلي بالمهلبية",
        desc: "حلى يجمع بين طبقة مهلبية كريمية وطبقة جيلي فراولة منعشة، في مزيج لذيذ ومتناسق.",
        img: "assets/13_strawberry_jelly_mahalabia.jpg"
      }
    ];

    const streamEl = document.getElementById("productStream");

    function renderProducts() {
      streamEl.innerHTML = PRODUCTS.map((p, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const revClass = idx % 2 === 1 ? "reverse" : "";
        return `
          <article class="product-row ${revClass}" data-id="${p.id}">
            <div class="product-media" data-open-modal="${p.id}">
              <span class="product-num">${num} / ${PRODUCTS.length}</span>
              <img class="product-img-drift" src="${p.img}" alt="${p.name}" loading="${idx < 2 ? "eager" : "lazy"}" decoding="async" />
            </div>
            <div class="product-info">
              <div class="product-accent-line"></div>
              <h3 class="product-name">${p.name}</h3>
              <p class="product-desc">${p.desc}</p>
            </div>
          </article>
        `;
      }).join("");
      observeRows();
    }

    function openModal(pid) {
      const prod = PRODUCTS.find(p => p.id === pid);
      if (!prod) return;
      document.getElementById("modalImg").src = prod.img;
      document.getElementById("modalImg").alt = prod.name;
      document.getElementById("modalTitle").textContent = prod.name;
      document.getElementById("modalDesc").textContent = prod.desc;
      const backdrop = document.getElementById("productModal");
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      const backdrop = document.getElementById("productModal");
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-open-modal]");
      if (trigger) openModal(trigger.getAttribute("data-open-modal"));
    });

    document.getElementById("closeModalBtn").addEventListener("click", closeModal);
    document.getElementById("productModal").addEventListener("click", (e) => {
      if (e.target.id === "productModal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    function observeRows() {
      const rows = document.querySelectorAll(".product-row");
      if (!("IntersectionObserver" in window)) {
        rows.forEach(r => r.classList.add("is-visible"));
        return;
      }
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });
      rows.forEach(r => obs.observe(r));
    }

    const milkPourClipPath = document.getElementById("milkPourClipPath");
    const heroBgImg = document.getElementById("heroBgImg");
    const heroLogo = document.getElementById("heroLogo");
    const siteHeader = document.getElementById("siteHeader");
    const scrollProgress = document.getElementById("scrollProgress");
    const productsStage = document.getElementById("products");
    const droplets = document.querySelectorAll(".milk-droplet");

    const finaleStage = document.getElementById("about");
    const finaleLogo = document.getElementById("finaleLogo");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let currentProgress = 0.04;
    let targetProgress = 0.04;
    let rafId = null;
    const SVG_H = 5400;

    function setMilkClip(progress) {
      const y = Math.max(180, Math.min(SVG_H + 120, 180 + progress * (SVG_H - 100)));
      const waveX = 600 + 300 * Math.sin(progress * Math.PI * 6.55 + 0.52);
      const bulge = progress < 0.99 ? 54 : 0;
      const d = `M 0 0 L 1200 0 L 1200 ${y.toFixed(1)} ` +
                `C ${(waveX + 260).toFixed(1)} ${(y + bulge * 0.25).toFixed(1)}, ` +
                `${(waveX + 120).toFixed(1)} ${(y + bulge).toFixed(1)}, ` +
                `${waveX.toFixed(1)} ${(y + bulge * 0.85).toFixed(1)} ` +
                `C ${(waveX - 130).toFixed(1)} ${(y + bulge * 0.9).toFixed(1)}, ` +
                `${(waveX - 280).toFixed(1)} ${(y + bulge * 0.2).toFixed(1)}, ` +
                `0 ${y.toFixed(1)} Z`;
      milkPourClipPath.setAttribute("d", d);
    }

    function tickAnimation() {
      const diff = targetProgress - currentProgress;
      currentProgress += diff * 0.1;
      setMilkClip(currentProgress);

      if (Math.abs(diff) > 0.0006) {
        rafId = requestAnimationFrame(tickAnimation);
      } else {
        currentProgress = targetProgress;
        setMilkClip(currentProgress);
        rafId = null;
      }
    }

    function scheduleTick() {
      if (!reduceMotion && rafId === null) {
        rafId = requestAnimationFrame(tickAnimation);
      }
    }

    // Lightweight scroll handler (zero layout thrashing, GPU transforms only)
    function updateScrollTargets() {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const docH = Math.max(1, document.documentElement.scrollHeight - vh);
      scrollProgress.style.width = `${(Math.min(1, Math.max(0, y / docH)) * 100).toFixed(2)}%`;
      siteHeader.classList.toggle("scrolled", y > 24);

      if (y < vh * 1.4 && !reduceMotion) {
        heroBgImg.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0) scale(${(1 + y * 0.00018).toFixed(4)})`;
        heroLogo.style.transform = `translate3d(0, ${(y * -0.06).toFixed(1)}px, 0)`;
      }

      const rect = productsStage.getBoundingClientRect();
      const stageStart = vh * 0.78;
      const stageTotal = Math.max(1, rect.height - vh * 0.15);
      targetProgress = Math.min(1, Math.max(0.05, (stageStart - rect.top) / stageTotal));

      if (!reduceMotion) {
        droplets.forEach(d => {
          const spd = parseFloat(d.getAttribute("data-speed") || "0.1");
          d.style.transform = `translate3d(0, ${(y * spd).toFixed(1)}px, 0)`;
        });
        // Lightweight fallback reveal for mobile WebViews
        document.querySelectorAll(".product-row:not(.is-visible)").forEach(r => {
          if (r.getBoundingClientRect().top < vh * 0.92) {
            r.classList.add("is-visible");
          }
        });
      }

      // Grand Obsidian Finale trigger & smooth logo scale-in
      if (finaleStage) {
        const fRect = finaleStage.getBoundingClientRect();
        const inFinale = fRect.top < vh * 0.62;
        document.body.classList.toggle("in-finale", inFinale);
        finaleStage.classList.toggle("is-active", fRect.top < vh * 0.8);

        if (!reduceMotion && fRect.top < vh) {
          const enterProgress = Math.min(1, Math.max(0, (vh - fRect.top) / (vh * 0.82)));
          const logoScale = 0.68 + enterProgress * 0.34;
          finaleLogo.style.transform = `scale(${logoScale.toFixed(3)})`;
        }
      }

      scheduleTick();
    }


    /* 1. Lift Liquid Curtain after paint */
    const liquidCurtain = document.getElementById("liquidCurtain");
    if (liquidCurtain && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTimeout(() => liquidCurtain.classList.add("lifted"), 520);
      setTimeout(() => { liquidCurtain.style.display = "none"; }, 1600);
    } else if (liquidCurtain) {
      liquidCurtain.style.display = "none";
    }

    window.addEventListener("scroll", updateScrollTargets, { passive: true });
    window.addEventListener("resize", updateScrollTargets, { passive: true });

    renderProducts();
    updateScrollTargets();
    if (reduceMotion) {
      setMilkClip(1);
      if (finaleStage) finaleStage.classList.add("is-active");
    } else {
      scheduleTick();
    }

    /* Dark Mode Toggle with safe localStorage persistence */
    const themeToggle = document.getElementById("themeToggle");
    const themeLabel = themeToggle ? themeToggle.querySelector(".theme-label") : null;

    function applyTheme(isDark) {
      document.body.classList.toggle("dark-mode", isDark);
      if (themeToggle) {
        themeToggle.setAttribute("aria-pressed", String(isDark));
      }
      if (themeLabel) {
        themeLabel.textContent = isDark ? "فاتح" : "داكن";
      }
    }

    try {
      const savedTheme = localStorage.getItem("abou-ammar-theme");
      if (savedTheme === "dark") applyTheme(true);
    } catch (_) {}

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const nextDark = !document.body.classList.contains("dark-mode");
        applyTheme(nextDark);
        try {
          localStorage.setItem("abou-ammar-theme", nextDark ? "dark" : "light");
        } catch (_) {}
      });
    }
