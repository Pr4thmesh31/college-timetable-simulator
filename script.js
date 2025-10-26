let classes = [];

function createForm() {
    const n = document.getElementById("numClasses").value;
    const form = document.getElementById("classForm");
    form.innerHTML = "";
    classes = [];
    for (let i = 0; i < n; i++) {
        form.innerHTML += `
      <h3>Class ${i+1}</h3>
      Name: <input type="text" id="name${i}" required><br>
      Start Time: <input type="number" id="start${i}" required>
      Duration: <input type="number" id="duration${i}" required>
      Priority: <input type="number" id="priority${i}" required><br>
    `;
        classes.push({ name: "", start: 0, duration: 0, priority: 0, waiting: 0, end: 0 });
    }
}

function runSimulation() {
    const n = classes.length;
    for (let i = 0; i < n; i++) {
        classes[i].name = document.getElementById(`name${i}`).value;
        classes[i].start = parseInt(document.getElementById(`start${i}`).value);
        classes[i].duration = parseInt(document.getElementById(`duration${i}`).value);
        classes[i].priority = parseInt(document.getElementById(`priority${i}`).value);
    }

    const algo = document.getElementById("algorithm").value;
    let copy = JSON.parse(JSON.stringify(classes));

    switch (algo) {
        case "1":
            fcfs(copy);
            break;
        case "2":
            sjf(copy);
            break;
        case "3":
            priority(copy);
            break;
    }

    const tbody = document.querySelector("#resultTable tbody");
    tbody.innerHTML = "";
    copy.forEach(c => {
        tbody.innerHTML += `<tr>
      <td>${c.name}</td><td>${c.start}</td><td>${c.duration}</td><td>${c.priority}</td>
      <td>${c.waiting}</td><td>${c.end}</td>
    </tr>`;
    });
}

// Scheduling Algorithms in JS
function fcfs(c) {
    c.sort((a, b) => a.start - b.start);
    let time = 0;
    c.forEach(cls => {
        if (time < cls.start) time = cls.start;
        cls.waiting = time - cls.start;
        cls.end = time + cls.duration;
        time += cls.duration;
    });
}

function sjf(c) {
    let time = 0,
        done = 0;
    let completed = Array(c.length).fill(false);
    while (done < c.length) {
        let idx = -1,
            minDur = 10000;
        for (let i = 0; i < c.length; i++) {
            if (!completed[i] && c[i].start <= time && c[i].duration < minDur) {
                minDur = c[i].duration;
                idx = i;
            }
        }
        if (idx == -1) { time++; continue; }
        c[idx].waiting = time - c[idx].start;
        c[idx].end = time + c[idx].duration;
        time += c[idx].duration;
        completed[idx] = true;
        done++;
    }
}

function priority(c) {
    let time = 0,
        done = 0;
    let completed = Array(c.length).fill(false);
    while (done < c.length) {
        let idx = -1,
            highP = 10000;
        for (let i = 0; i < c.length; i++) {
            if (!completed[i] && c[i].start <= time && c[i].priority < highP) {
                highP = c[i].priority;
                idx = i;
            }
        }
        if (idx == -1) { time++; continue; }
        c[idx].waiting = time - c[idx].start;
        c[idx].end = time + c[idx].duration;
        time += c[idx].duration;
        completed[idx] = true;
        done++;
    }
}