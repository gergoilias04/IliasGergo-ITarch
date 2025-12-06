// js/hike-calculator.js
"use strict";

/*
  Egyszerű túra kalkulátor:
  - Bemenet: táv (km), szintemelkedés (m), tempó (km/h), hátizsák súlya, terep típusa
  - Kimenet: becsült idő (óra + perc), nehézségi szint (könnyű/közepes/nehéz),
    és néhány magyarázó szöveg.
*/

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("hike-calculator");
    const resultBox = document.getElementById("calcResult");
    const resetBtn = document.getElementById("resetCalc");

    if (!form || !resultBox) return;

    const formatTime = (hoursDecimal) => {
        const totalMinutes = Math.round(hoursDecimal * 60);
        const h = Math.floor(totalMinutes / 60);
        const m = totalMinutes % 60;
        if (h === 0) return `${m} perc`;
        return `${h} óra ${m} perc`;
    };

    const classifyDifficulty = (score) => {
        if (score < 20) return "könnyű";
        if (score < 40) return "közepes";
        return "nehéz";
    };

    const difficultyClass = (difficulty) => {
        if (difficulty === "könnyű") return "easy";
        if (difficulty === "közepes") return "medium";
        return "hard";
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const distanceKm = parseFloat(form.distanceKm.value);
        const elevationGain = parseFloat(form.elevationGain.value);
        const pace = parseFloat(form.pace.value);
        const backpackWeight = parseFloat(form.backpackWeight.value || "0");
        const terrain = form.terrain.value;

        if (isNaN(distanceKm) || distanceKm <= 0 ||
            isNaN(elevationGain) || elevationGain < 0) {
            resultBox.textContent = "Kérlek, adj meg érvényes távot és szintemelkedést!";
            resultBox.className = "calc-result hard";
            return;
        }

        // Alap idő (Naismith-szabály ihlette, leegyszerűsítve)
        let baseHours = distanceKm / pace + elevationGain / 600;

        // Terep módosítók
        let terrainFactor = 1;
        if (terrain === "mixed") terrainFactor = 1.15;
        if (terrain === "technical") terrainFactor = 1.3;
        baseHours *= terrainFactor;

        // Hátizsák súlya – minden +5 kg kb. +5%
        if (!isNaN(backpackWeight) && backpackWeight > 0) {
            const weightFactor = 1 + (backpackWeight / 5) * 0.05;
            baseHours *= weightFactor;
        }

        // Egyszerű „nehézségi pont”
        const score = distanceKm + elevationGain / 50;
        const difficulty = classifyDifficulty(score);

        resultBox.className = `calc-result ${difficultyClass(difficulty)}`;
        resultBox.innerHTML = `
            <strong>Becsült idő:</strong> ${formatTime(baseHours)}<br>
            <strong>Nehézség:</strong> ${difficulty.toUpperCase()}<br><br>
            <em>Megjegyzés:</em> az eredmény csak tájékoztató jellegű. 
            Mindig vedd figyelembe az aktuális időjárást, a saját edzettségedet 
            és a terep valós állapotát.
        `;
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            form.reset();
            resultBox.className = "calc-result";
            resultBox.textContent = "Adj meg adatokat, majd kattints a „Kalkuláció” gombra.";
        });
    }
});
