let processCount = 0;

// FUNCTION TO ADD A NEW PROCESS ROW
function addProcessRow() {
  processCount++;
  const table = document.getElementById("fcfsTable");
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>P${processCount}</td>
    <td><input type="number" min="0" class="at"></td>
    <td><input type="number" min="1" class="bt"></td>
    <td class="ct"></td>
    <td class="tat"></td>
    <td class="wt"></td>
  `;

  table.appendChild(row);
}

// FUNCTION TO CALCULATE FCFS
function calculateFCFS() {
  let rows = document.querySelectorAll("#fcfsTable tr");
  let processes = [];

  // EXTRACT USER INPUT FOR AT AND BT
  for (let i = 1; i < rows.length; i++) {
    let at = parseInt(rows[i].querySelector(".at").value);
    let bt = parseInt(rows[i].querySelector(".bt").value);

    if (!isNaN(at) && !isNaN(bt)) {
      processes.push({
        process: "P" + i,
        at: at,
        bt: bt,
        index: i - 1
      });
    }
  }

  if (processes.length === 0) {
    alert("Please input at least one process!");
    return;
  }

  // SORT PROCESSES BY ARRIVAL TIME (AT)
  processes.sort((a, b) => a.at - b.at);

  let currentTime = 0;
  let ganttChart = [];
  let results = [];

  // CALCULATE CT, TAT, AND WT FOR EACH PROCESS
  for (let i = 0; i < processes.length; i++) {
    let process = processes[i];

    // HANDLE IDLE TIME
    if (currentTime < process.at) {
      ganttChart.push({ process: "idle", start: currentTime, end: process.at });
      currentTime = process.at;
    }

    let ct = currentTime + process.bt;
    let tat = ct - process.at;
    let wt = tat - process.bt;

    results.push({
      process: process.process,
      ct: ct,
      tat: tat,
      wt: wt,
      index: process.index
    });

    ganttChart.push({ process: process.process, start: currentTime, end: ct });

    currentTime = ct;
  }

  // DISPLAY RESULTS IN THE TABLE
  results.forEach(result => {
    let row = rows[result.index + 1];
    row.querySelector(".ct").innerText = result.ct;
    row.querySelector(".tat").innerText = result.tat;
    row.querySelector(".wt").innerText = result.wt;
  });

  // DISPLAY THE GANTT CHART
  displayGanttChart(ganttChart);
}

// FUNCTION TO DISPLAY GANTT CHART WITH FIXED BOX SIZE
function displayGanttChart(ganttData) {
  let ganttContainer = document.getElementById("ganttChart");
  ganttContainer.innerHTML = "";

  // CREATE A WRAPPER FOR THE GANTT BOXES
  let ganttWrapper = document.createElement("div");
  ganttWrapper.style.display = "flex";

  // FIXED WIDTH FOR EACH BOX (e.g., 60px)
  const fixedBoxWidth = "60px";

  ganttData.forEach(item => {
    // CREATE GANTT BOX
    let ganttBox = document.createElement("div");
    ganttBox.className = "gantt-box";
    ganttBox.style.width = fixedBoxWidth;
    ganttBox.style.height = "60px";
    ganttBox.style.display = "flex";
    ganttBox.style.alignItems = "center";
    ganttBox.style.justifyContent = "center";
    ganttBox.style.border = "1px solid #000";
    ganttBox.style.backgroundColor = item.process === "idle" ? "#ccc" : "#ADD8E6";

    // PROCESS NAME INSIDE THE BOX
    let processLabel = document.createElement("span");
    processLabel.innerText = item.process;
    ganttBox.appendChild(processLabel);

    ganttWrapper.appendChild(ganttBox);
  });

  // APPEND THE WRAPPER TO THE GANTT CONTAINER
  ganttContainer.appendChild(ganttWrapper);

  // CREATE CT LABELS BELOW THE GANTT CHART
  let ctLabels = document.createElement("div");
  ctLabels.style.display = "flex";

  // INITIAL ZERO LABEL
  let zeroLabel = document.createElement("div");
  zeroLabel.style.width = fixedBoxWidth;
  zeroLabel.style.textAlign = "center";
  zeroLabel.innerText = "0";
  ctLabels.appendChild(zeroLabel);

  ganttData.forEach(item => {
    let ctLabel = document.createElement("div");
    ctLabel.style.width = fixedBoxWidth;
    ctLabel.style.textAlign = "center";
    ctLabel.innerText = item.end;
    ctLabels.appendChild(ctLabel);
  });

  ganttContainer.appendChild(ctLabels);
}