/* Store only learning outcomes in this browser. Site saves continue independently. */
window.recordMissionProgress = function (subject, key, current) {
  try {
    const previous = JSON.parse(localStorage.getItem(key) || '{}');
    const now = new Date();
    const day = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
      .map(part => String(part).padStart(2, '0')).join('-');
    const logKey = 'mission-control.activity.' + subject + '.' + day;
    const events = JSON.parse(localStorage.getItem(logKey) || '{}');
    let changed = false;
    function record(id, topic, result) {
      events[id] = { topic, result, at: now.getTime() };
      changed = true;
    }
    function completions(group, labels, title) {
      for (const [id, steps] of Object.entries(current[group] || {})) {
        const before = previous[group]?.[id] || {};
        for (const [step, label] of Object.entries(labels)) {
          if (steps[step] && !before[step]) record(group + '/' + id + '/' + step, title(id), label);
        }
      }
    }
    function stars(title) {
      for (const [id, count] of Object.entries(current.stars || {})) {
        if (count > (previous.stars?.[id] || 0)) {
          record('stars/' + id, title(id), 'Chapter challenge · ' + count + ' of 3 stars');
        }
      }
    }
    if (subject === 'islamic') {
      completions('prog', {
        learn:'Lesson studied', quiz:'Quiz completed', fill:'Fill-in practice completed',
        recall:'Recall practice completed', star:'Lesson star challenge passed'
      }, id => (typeof LESSONS !== 'undefined' && LESSONS.find(lesson => lesson.code === id)?.title) || 'Lesson ' + id);
      stars(id => (typeof NQ !== 'undefined' && NQ.CH[id]?.[1]) || 'Chapter ' + id);
    }
    if (subject === 'science') {
      const title = id => (typeof SYLLABUS !== 'undefined' &&
        SYLLABUS.flatMap(unit => unit.chapters).find(chapter => chapter.id === id)?.title) || id;
      completions('stageDone', {
        poe:'Prediction and experiment completed', learn:'Lesson studied', explore:'Exploration completed',
        sort:'Sorting practice completed', words:'Vocabulary practice completed',
        practice:'Book practice completed'
      }, title);
      for (const [id, tasks] of Object.entries(current.tasksDone || {})) {
        for (const [task, done] of Object.entries(tasks)) {
          if (done && !previous.tasksDone?.[id]?.[task]) {
            record('task/' + id + '/' + task, title(id),
              task === 'r' ? 'Recall activity completed' : 'Activity ' + (Number(task) + 1) + ' completed');
          }
        }
      }
      stars(title);
    }
    if (subject === 'urdu') {
      const before = new Map((previous.profiles?.son?.words || []).map(word => [word.target, word]));
      for (const word of current.profiles?.son?.words || []) {
        const old = before.get(word.target);
        const lastMiss = word.wrongHistory?.at(-1)?.at || 0;
        const previousMiss = old?.wrongHistory?.at(-1)?.at || 0;
        if (lastMiss > previousMiss && now.getTime() - lastMiss < 30000) {
          record('word/' + word.target, word.target, 'Practised · could use another look');
        } else if ((word.streak || 0) > (old?.streak || 0)) {
          record('word/' + word.target, word.target,
            word.stage >= 3 ? 'Recalled correctly · Full Bloom in Word Garden' : 'Recalled correctly');
        }
      }
    }
    if (changed) localStorage.setItem(logKey, JSON.stringify(events));
  } catch {
    // A blocked or full browser store must never interrupt a lesson.
  }
};

