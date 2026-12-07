(function () {
  const questions = [
    {
      prompt: "Dimensi manakah dalam kerangka TELOS yang mengevaluasi apakah karyawan mau dan sanggup memakai sistem baru?",
      options: ["Technical Feasibility", "Operational Feasibility", "Legal Feasibility"],
      answer: 1,
      explanation: "Operational Feasibility mengkaji kesiapan budaya organisasi, resistensi karyawan, dan dampak perubahan alur kerja harian terhadap manusia yang menjalankannya."
    },
    {
      prompt: "Metode peluncuran sistem di mana sistem lama dan sistem baru dijalankan bersamaan selama satu bulan disebut?",
      options: ["Parallel Running (paling aman untuk proses kritis)", "Big Bang Cut-over (langsung matikan seketika)", "Phased Abolition"],
      answer: 0,
      explanation: "Parallel Running memberi jaring pengaman: jika software baru mengalami crash atau bug di lapangan, operasional tetap ditopang sistem lama."
    },
    {
      prompt: "Mengapa fenomena Shadow IT, seperti karyawan mencatat data di WhatsApp pribadi, berbahaya?",
      options: ["Karena membuat kuota internet kantor cepat habis.", "Karena data disimpan di luar pengelolaan akses dan audit perusahaan, meningkatkan risiko kebocoran serta ketidakpatuhan.", "Karena WhatsApp tidak bisa menampilkan flowchart."],
      answer: 1,
      explanation: "Shadow IT menghilangkan asas kepatuhan dan audit trail. Jika perangkat hilang atau diretas, data pelanggan korporat dapat terekspos di luar perlindungan sistem resmi."
    },
    {
      prompt: "Memastikan staf kasir tidak bisa melihat laporan laba bersih pemilik toko menerapkan prinsip apa?",
      options: ["RBAC & prinsip hak akses terkecil (Least Privilege).", "Boundary Message Event.", "Heuristic Resequencing."],
      answer: 0,
      explanation: "RBAC membatasi visibilitas dan aksi pengguna berdasarkan perannya. Pembatasan ini membantu menjaga Confidentiality data internal."
    }
  ];

  let current = 0;
  let selected = null;
  let score = 0;
  let answered = false;
  let activeRoot = null;

  function reset() {
    current = 0;
    selected = null;
    score = 0;
    answered = false;
  }

  function render() {
    const root = activeRoot;
    if (!root) {
      return;
    }
    const questionSlot = root.querySelector("[data-quiz-question]");
    const optionsSlot = root.querySelector("[data-quiz-options]");
    const explanation = root.querySelector("[data-quiz-explanation]");
    const submit = root.querySelector("[data-quiz-submit]");
    const result = root.querySelector("[data-quiz-result]");
    const hint = root.querySelector("[data-quiz-hint]");
    const count = root.querySelector("[data-quiz-count]");
    const progress = root.querySelector("[data-quiz-progress]");

    if (current >= questions.length) {
      root.querySelector(".quiz-top").hidden = true;
      root.querySelector(".quiz-progress").hidden = true;
      questionSlot.innerHTML = "";
      optionsSlot.innerHTML = "";
      explanation.hidden = true;
      submit.hidden = true;
      hint.textContent = "";
      result.hidden = false;
      result.innerHTML = '<span class="result-orbit">' + score + '<small>/' + questions.length + '</small></span><div><span class="section-chip">SELESAI</span><h3>' + (score === questions.length ? "Semua jawaban tepat!" : "Kuis selesai.") + '</h3><p>Skor formatif: <b>' + score + ' dari ' + questions.length + '</b>. Baca kembali pembahasan untuk menguatkan pemahaman.</p><button class="primary-button" type="button" data-quiz-retry>Ulangi kuis <span>↻</span></button></div>';
      root.querySelector("[data-quiz-retry]").addEventListener("click", function () {
        reset();
        render();
      });
      return;
    }

    const question = questions[current];
    root.querySelector(".quiz-top").hidden = false;
    root.querySelector(".quiz-progress").hidden = false;
    result.hidden = true;
    submit.hidden = false;
    count.textContent = String(current + 1);
    progress.style.width = ((current + 1) / questions.length * 100) + "%";
    questionSlot.innerHTML = '<span class="question-index">SOAL ' + String(current + 1).padStart(2, "0") + '</span><h3>' + question.prompt + '</h3>';
    optionsSlot.innerHTML = "";
    question.options.forEach(function (option, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.dataset.option = String(index);
      button.innerHTML = '<span class="option-letter">' + String.fromCharCode(65 + index) + '</span><span>' + option + '</span><i></i>';
      button.disabled = answered;
      if (answered && index === question.answer) {
        button.classList.add("correct");
      } else if (answered && index === selected) {
        button.classList.add("wrong");
      } else if (selected === index) {
        button.classList.add("selected");
      }
      button.addEventListener("click", function () {
        if (answered) {
          return;
        }
        selected = index;
        optionsSlot.querySelectorAll(".quiz-option").forEach(function (other) {
          other.classList.toggle("selected", Number(other.dataset.option) === index);
        });
        submit.disabled = false;
        hint.textContent = "Pilihan " + String.fromCharCode(65 + index) + " dipilih.";
      });
      optionsSlot.appendChild(button);
    });

    explanation.hidden = !answered;
    if (answered) {
      explanation.innerHTML = '<b>' + (selected === question.answer ? "Tepat." : "Belum tepat.") + '</b><span>' + question.explanation + '</span>';
      hint.textContent = "Baca pembahasan, lalu lanjutkan.";
      submit.disabled = false;
      submit.innerHTML = current === questions.length - 1 ? 'Lihat hasil <span>→</span>' : 'Soal berikutnya <span>→</span>';
    } else {
      submit.disabled = selected === null;
      submit.innerHTML = 'Kirim jawaban <span>→</span>';
      hint.textContent = "Pilih satu jawaban, lalu kirim.";
    }
  }

  window.PresentationQuiz = {
    mount: function (root) {
      const quiz = root.querySelector("#quizRoot");
      if (!quiz) {
        activeRoot = null;
        return;
      }
      if (activeRoot !== quiz) {
        reset();
        activeRoot = quiz;
        quiz.querySelector("[data-quiz-submit]").addEventListener("click", function () {
          if (current >= questions.length) {
            return;
          }
          if (!answered) {
            if (selected === null) {
              return;
            }
            answered = true;
            if (selected === questions[current].answer) {
              score += 1;
            }
          } else {
            current += 1;
            selected = null;
            answered = false;
          }
          render();
        });
      }
      render();
    }
  };
}());
