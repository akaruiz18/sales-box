/* SALES BOX - NAVIGATION COMMUNE V1
   Wallonie 2 - extensible aux autres districts
   Aucun accès Supabase, aucune modification de données.
*/
(() => {
  "use strict";

  const ROOT = "https://akaruiz18.github.io/";

  const SHOPS = [
    ["Charleroi Rive Gauche", 1, 1, 1, 1],
    ["Arlon", 2, 9, 4, 2],
    ["Bastogne", 3, 6, 11, 3],
    ["BelleFleur", 10, 10, 2, 10],
    ["Châtelineau", 4, 3, 10, 4],
    ["Corbais", 5, 8, 7, 5],
    ["Dinant", 6, 12, 8, 6],
    ["Flying", 12, 7, 12, 12],
    ["Louvain-la-Neuve", 7, 4, 6, 7],
    ["Marche-en-Famenne", 8, 5, 5, 8],
    ["Namur", 9, 2, 9, 9],
    ["Wavre", 11, 11, 3, 11]
  ];

  // Chaque ligne :
  // nom, id Sales Board, id Sales Tâches,
  // id Shop Organisation, id de référence.

  const APPS = {
    battle: {
      label: "⚔️ Sales Battle",
      url: s =>
        ROOT + "Sales-Battle/battle.html?shop=" +
        encodeURIComponent(s[0])
    },
    board: {
      label: "🎯 Sales Board",
      url: s =>
        ROOT + "sales-board/board-w2.html?shop=" + s[1]
    },
    tasks: {
      label: "✅ Sales Tâches",
      url: s =>
        s[2] === 1
          ? ROOT + "sales-taches/taches-charleroi.html"
          : ROOT + "sales-taches/taches-w2.html?shop=" + s[2]
    },
    organisation: {
      label: "🏪 Shop Organisation",
      url: s =>
        ROOT + "shop-organisation/organisation.html?shop=" + s[3]
    }
  };

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  function findShop(app, value) {
    if (app === "battle") {
      return SHOPS.find(s =>
        normalize(s[0]) === normalize(value)
      );
    }

    const column = {
      board: 1,
      tasks: 2,
      organisation: 3
    }[app];

    if (!column) return null;

    return SHOPS.find(s =>
      s[column] === Number(value)
    );
  }

  function render(options = {}) {
    const currentApp = options.app;
    const target = document.getElementById(
      options.targetId || "salesboxNavigation"
    );

    if (!target || !APPS[currentApp]) return;

    const shop = findShop(currentApp, options.shop);

    if (!shop) {
      target.replaceChildren();
      return;
    }

    if (!document.getElementById("salesbox-nav-style")) {
      const style = document.createElement("style");
      style.id = "salesbox-nav-style";
      style.textContent = `
        .salesbox-nav {
          display:flex;
          justify-content:center;
          flex-wrap:wrap;
          gap:10px;
          margin:15px auto 22px;
        }
        .salesbox-nav a {
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:12px 17px;
          border-radius:11px;
          background:#eee8fb;
          border:1px solid #ddd1f5;
          color:#4924a5;
          font:700 13px Arial,sans-serif;
          text-decoration:none;
          transition:background .2s,transform .2s;
        }
        .salesbox-nav a:hover {
          background:#e1d5fa;
          transform:translateY(-2px);
        }
        .salesbox-nav a:focus-visible {
          outline:3px solid #a782f0;
          outline-offset:3px;
        }
        @media(max-width:450px) {
          .salesbox-nav a {
            flex:1 1 100%;
          }
        }
        @media(prefers-reduced-motion:reduce) {
          .salesbox-nav a {
            transition:none;
          }
        }
      `;
      document.head.appendChild(style);
    }

    target.replaceChildren();
    target.classList.add("salesbox-nav");

    Object.entries(APPS).forEach(([key, app]) => {
      if (key === currentApp) return;

      const link = document.createElement("a");
      link.href = app.url(shop);
      link.textContent = app.label;
      link.setAttribute(
        "aria-label",
        app.label + " - " + shop[0]
      );

      target.appendChild(link);
    });
  }

  window.SalesBoxNavigation = {
    render,
    findShop
  };
})();
