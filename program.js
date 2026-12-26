/* Программа и лестницы упражнений.
   Лестница: [упражнение, стартовый вес, повторы от, до, порог]. Порог: рабочий вес, с которым пора к следующей ступени.
   Для своего веса и секунд порог не нужен: ступень пройдена, когда дважды сделан верх диапазона. */
window.PROGRAM = {
  LAD: {
    thrust: { n: "Ягодичный мост", s: [["gb_db", 10, 10, 15, 20], ["hipthrust", 30, 8, 12, 60], ["hipthrust_p", 50, 8, 10, 75], ["hipthrust_b", 40, 8, 12]] },
    hinge: { n: "Тяга от таза", s: [["pullthrough", 10, 10, 15, 20], ["rdl_db", 8, 10, 12, 14], ["rdl", 30, 8, 12, 45], ["rdl_b", 10, 8, 12]] },
    squat: { n: "Приседания", s: [["goblet", 8, 10, 12, 18], ["squat", 20, 8, 12, 40], ["sq_pause", 30, 6, 10]] },
    lunge: { n: "Выпады", s: [["split_sq", 4, 8, 12, 8], ["rev_lunge", 6, 8, 12, 10], ["bulgar", 6, 8, 12, 14], ["rev_lunge_d", 12, 8, 12]] },
    abd: { n: "Отведение бедра", s: [["abduct", 20, 15, 20, 40], ["abduct_lean", 30, 15, 20, 50], ["cable_abd", 5, 12, 15]] },
    kick: { n: "Отведение назад", s: [["donkey", 0, 15, 20], ["kickback", 5, 12, 15, 11], ["kickback_45", 7.5, 12, 15]] },
    hyp: { n: "Гиперэкстензия", s: [["hyper_gl", 0, 12, 20], ["hyper_gl_w", 5, 12, 15]] },
    curl: { n: "Сгибания ног", s: [["legcurl_s", 15, 10, 15, 30], ["legcurl", 20, 10, 12, 35], ["ball_curl", 0, 10, 15], ["nordic", 0, 4, 8]] },
    vpull: { n: "Тяга сверху", s: [["pulldown_n", 20, 10, 12, 32], ["pulldown_w", 25, 8, 12, 37], ["pullup_a", 30, 6, 10, 10], ["chinup", 0, 3, 8]] },
    row: { n: "Тяга к поясу", s: [["row_mach", 15, 10, 12, 30], ["row_cable", 22.5, 10, 12, 35], ["db_row", 10, 8, 12]] },
    push: { n: "Отжимания", s: [["pushup_incl", 0, 8, 15], ["pushup_knee", 0, 8, 15], ["pushup", 0, 5, 12]] },
    core: { n: "Пресс", s: [["deadbug", 0, 8, 14], ["plank", 0, 30, 60], ["revcrunch", 0, 10, 15], ["hangknee", 0, 8, 15], ["hangleg", 0, 6, 12]] },
    obl: { n: "Косые и талия", s: [["pallof", 5, 10, 15, 12], ["sideplank", 0, 20, 45], ["woodchop", 7.5, 10, 15]] }
  },
  WDS: [1, 3, 5],
  DAYS: [
    { id: "A", n: "Ягодицы", emb: "heart", items: [
      { ex: "gb_db", lad: "thrust", sets: 4, rest: 120, main: 1 }, { ex: "pullthrough", lad: "hinge", sets: 3, rest: 90, main: 1 },
      { ex: "hyper_gl", lad: "hyp", sets: 3, rest: 75 }, { ex: "abduct", lad: "abd", sets: 3, rest: 60 },
      { ex: "deadbug", lad: "core", sets: 3, rest: 45 }, { ex: "walk_incl", sets: 1, lo: 12, hi: 20, rest: 0 }] },
    { id: "B", n: "Верх", emb: "wings", items: [
      { ex: "pulldown_n", lad: "vpull", sets: 3, rest: 90 }, { ex: "db_ohp", sets: 3, lo: 10, hi: 12, rest: 90, kg: 4 },
      { ex: "row_mach", lad: "row", sets: 3, rest: 75 }, { ex: "pushup_incl", lad: "push", sets: 3, rest: 75 },
      { ex: "lateral", sets: 2, lo: 12, hi: 15, rest: 60, kg: 2 }, { ex: "donkey", lad: "kick", sets: 3, rest: 45 },
      { ex: "pallof", lad: "obl", sets: 3, rest: 45 }] },
    { id: "C", n: "Ноги", emb: "star", items: [
      { ex: "goblet", lad: "squat", sets: 4, rest: 120, main: 1 }, { ex: "split_sq", lad: "lunge", sets: 3, rest: 90, main: 1 },
      { ex: "gb_1", sets: 3, lo: 8, hi: 15, rest: 60 }, { ex: "legcurl_s", lad: "curl", sets: 3, rest: 75 },
      { ex: "calf_db", sets: 2, lo: 12, hi: 15, rest: 45, kg: 6 }, { ex: "sideplank_k", sets: 2, lo: 20, hi: 40, rest: 45 },
      { ex: "walk_incl", sets: 1, lo: 12, hi: 20, rest: 0 }] }
  ],
  /* разминка: текст и упражнение, чью подсказку открывает «?»; пусто = первое упражнение дня */
  WARM: [["5 минут ходьбы или эллипса", "walk_incl"], ["10 приседаний без веса", "sq_bw"], ["15 мостов на полу с паузой вверху", "glutebridge"], ["По 10 шагов в сторону с резинкой", "lateral_walk"], ["10 повторов первого упражнения с половиной веса", ""]],
  COOL: ["hipflex", "fig4", "ham_st", "child"],
  phase(w) { const k = (w - 1) % 12 + 1; const p = k <= 4 ? "База" : k <= 8 ? "Рост" : "Сила и форма"; return { k, p, light: k === 4 || k === 8, intro: w === 1, plus: k >= 9, about: k <= 4 ? "Осваиваем технику и находим свои веса." : k <= 8 ? "Веса и повторы растут, упражнения становятся сложнее." : "Дополнительный подход в главных упражнениях." }; }
};
