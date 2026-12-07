(function () {
  const games = {
    telos: [
      { id: "economic", item: "Apakah penghematan biaya lembur melampaui biaya server cloud?", target: "Economic · Manfaat dan biaya" },
      { id: "technical", item: "Apakah modem 4G cadangan siap jika kabel optik terputus?", target: "Technical · Infrastruktur" },
      { id: "operational", item: "Apakah staf kasir menolak tablet karena takut disalahkan?", target: "Operational · Kesiapan staf" },
      { id: "legal", item: "Apakah dasar transfer data KTP ke cloud sudah dikaji?", target: "Legal · Kepatuhan" },
      { id: "schedule", item: "Apakah tim dapat memenuhi target go-live delapan pekan?", target: "Schedule · Kapasitas & waktu" }
    ],
    security: [
      { id: "access", item: "Kasir dapat menghapus riwayat penjualan tanpa jejak.", target: "Terapkan RBAC; batasi hak akses dan simpan jejak transaksi." },
      { id: "recovery", item: "Database server toko terkunci ransomware.", target: "Backup otomatis berkala dan uji pemulihan." },
      { id: "webhook", item: "Hacker memalsukan status pembayaran berhasil.", target: "Verifikasi HMAC webhook, timestamp, dan duplikasi pesan." },
      { id: "encryption", item: "Data terbaca saat dikirim dan saat tersimpan.", target: "Gunakan TLS 1.3 saat transit dan AES-256 saat tersimpan." },
      { id: "login", item: "Portal checkout diserang brute-force kata sandi.", target: "Terapkan rate limiting (maks. 5 percobaan) dan reCAPTCHA." }
    ]
  };

  function createCard(pair, isTarget, gameName) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = isTarget ? "match-target" : "match-card";
    card.dataset.pair = pair.id;
    card.dataset.game = gameName;
    card.dataset.kind = isTarget ? "target" : "item";
    card.draggable = !isTarget;
    card.setAttribute("aria-pressed", "false");
    card.textContent = isTarget ? pair.target : pair.item;
    if (!isTarget) {
      const handle = document.createElement("span");
      handle.className = "drag-handle";
      handle.setAttribute("aria-hidden", "true");
      handle.textContent = "⠿";
      card.appendChild(handle);
    }
    return card;
  }

  function mountGame(board, name) {
    const pairs = games[name];
    const items = board.querySelector("[data-items]");
    const targets = board.querySelector("[data-targets]");
    const feedback = board.parentElement.querySelector(".game-feedback");
    const reset = board.parentElement.querySelector("[data-reset]");
    if (board.dataset.ready === "true") {
      return;
    }
    board.dataset.ready = "true";
    pairs.forEach(function (pair) {
      items.appendChild(createCard(pair, false, name));
      targets.appendChild(createCard(pair, true, name));
    });

    let selected = null;
    let matches = 0;
    function clearSelection() {
      if (selected) {
        selected.classList.remove("selected");
        selected.setAttribute("aria-pressed", "false");
        selected = null;
      }
    }
    function markMatch(item, target) {
      if (item.dataset.pair === target.dataset.pair) {
        item.classList.add("matched");
        target.classList.add("matched");
        item.disabled = true;
        target.disabled = true;
        matches += 1;
        feedback.textContent = matches === pairs.length
          ? (name === "telos" ? "Pemetaan TELOS akurat! Kelima pertanyaan telah terpasang." : "Kontrol tepat sasaran! Lima pasangan telah cocok; efektivitas tetap perlu diuji.")
          : "Tepat. " + matches + " dari " + pairs.length + " pasangan selesai.";
        return true;
      }
      item.classList.add("incorrect");
      target.classList.add("incorrect");
      feedback.textContent = "Belum cocok. Perhatikan petunjuk di kartu lalu coba lagi.";
      window.setTimeout(function () {
        item.classList.remove("incorrect");
        target.classList.remove("incorrect");
      }, 650);
      return false;
    }
    function handleClick(card) {
      if (card.disabled) {
        return;
      }
      if (!selected) {
        selected = card;
        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");
        return;
      }
      if (selected === card) {
        clearSelection();
        return;
      }
      if (selected.dataset.kind === card.dataset.kind) {
        clearSelection();
        selected = card;
        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");
        return;
      }
      const item = selected.dataset.kind === "item" ? selected : card;
      const target = selected.dataset.kind === "target" ? selected : card;
      clearSelection();
      markMatch(item, target);
    }
    board.addEventListener("click", function (event) {
      const card = event.target.closest("button[data-pair]");
      if (card && board.contains(card)) {
        handleClick(card);
      }
    });
    items.addEventListener("dragstart", function (event) {
      const card = event.target.closest("button[data-pair]");
      if (!card || card.disabled) {
        event.preventDefault();
        return;
      }
      event.dataTransfer.setData("text/plain", card.dataset.pair);
      event.dataTransfer.setData("application/x-presentation-game", name);
      event.dataTransfer.effectAllowed = "move";
    });
    targets.addEventListener("dragover", function (event) {
      if (event.target.closest("button[data-pair]")) {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
      }
    });
    targets.addEventListener("drop", function (event) {
      const target = event.target.closest("button[data-pair]");
      if (!target || target.disabled || event.dataTransfer.getData("application/x-presentation-game") !== name) {
        return;
      }
      event.preventDefault();
      const pairId = event.dataTransfer.getData("text/plain");
      const item = items.querySelector('button[data-pair="' + pairId + '"]');
      if (item) {
        markMatch(item, target);
      }
    });
    reset.addEventListener("click", function () {
      board.dataset.ready = "false";
      items.replaceChildren();
      targets.replaceChildren();
      feedback.textContent = name === "telos"
        ? "Cocokkan semua 5 kartu untuk menuntaskan tantangan."
        : "Kontrol yang tepat membantu mengurangi risiko; efektivitas tetap perlu diuji.";
      selected = null;
      matches = 0;
      mountGame(board, name);
    });
  }

  window.PresentationGames = {
    mount: function (root) {
      root.querySelectorAll("[data-game]").forEach(function (board) {
        mountGame(board, board.dataset.game);
      });
    }
  };
}());
