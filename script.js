document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('risk-form');
    const resultContainer = document.getElementById('result-container');
    const totalScoreElem = document.getElementById('total-score');
    const riskLevelElem = document.getElementById('risk-level');
    const riskDescriptionElem = document.getElementById('risk-description');
    const riskChartCanvas = document.getElementById('risk-chart');
    const assetListElem = document.getElementById('asset-list');
    const retryBtn = document.getElementById('retry-btn');

    let riskChart;

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        let totalScore = 0;
        const formData = new FormData(form);
        for (const value of formData.values()) {
            totalScore += parseInt(value);
        }

        let level = '';
        let description = '';
        let assetAllocation;
        let colors;

        if (totalScore <= 60) {
            level = 'รับความเสี่ยงได้สูง (High Risk)';
            description = 'คุณสามารถยอมรับความผันผวนสูงเพื่อผลตอบแทนระยะยาว';
            assetAllocation = { 'หุ้น/กองทุนหุ้น': 80, 'ตราสารหนี้': 15, 'เงินฝาก/ตลาดเงิน': 5 };
            colors = {
                'หุ้น/กองทุนหุ้น': 'rgba(255, 99, 132, 0.8)',
                'ตราสารหนี้': 'rgba(54, 162, 235, 0.8)',
                'เงินฝาก/ตลาดเงิน': 'rgba(255, 206, 86, 0.8)'
            };
        } else if (totalScore <= 100) {
            level = 'รับความเสี่ยงได้ปานกลาง (Medium Risk)';
            description = 'คาดหวังผลตอบแทนมากกว่าเงินฝาก พร้อมรับความผันผวนระดับหนึ่ง';
            assetAllocation = { 'หุ้น/กองทุนหุ้น': 50, 'ตราสารหนี้': 40, 'เงินฝาก/ตลาดเงิน': 10 };
            colors = {
                'หุ้น/กองทุนหุ้น': 'rgba(255, 99, 132, 0.8)',
                'ตราสารหนี้': 'rgba(54, 162, 235, 0.8)',
                'เงินฝาก/ตลาดเงิน': 'rgba(255, 206, 86, 0.8)'
            };
        } else {
            level = 'รับความเสี่ยงได้ต่ำ (Low Risk)';
            description = 'เน้นความปลอดภัยของเงินต้นและผลตอบแทนที่มั่นคง';
            assetAllocation = { 'หุ้น/กองทุนหุ้น': 15, 'ตราสารหนี้': 55, 'เงินฝาก/ตลาดเงิน': 30 };
            colors = {
                'หุ้น/กองทุนหุ้น': 'rgba(255, 99, 132, 0.8)',
                'ตราสารหนี้': 'rgba(54, 162, 235, 0.8)',
                'เงินฝาก/ตลาดเงิน': 'rgba(255, 206, 86, 0.8)'
            };
        }

        totalScoreElem.textContent = `คะแนนรวมของคุณคือ: ${totalScore}`;
        riskLevelElem.textContent = level;
        riskDescriptionElem.textContent = description;

        assetListElem.innerHTML = '';
        for (const asset in assetAllocation) {
            const li = document.createElement('li');
            li.style.backgroundColor = colors[asset].replace('0.8', '0.2');
            li.style.borderLeft = `5px solid ${colors[asset]}`;
            li.innerHTML = `${asset} <span>${assetAllocation[asset]}%</span>`;
            assetListElem.appendChild(li);
        }

        if (riskChart) riskChart.destroy();

        riskChart = new Chart(riskChartCanvas, {
            type: 'pie',
            data: {
                labels: Object.keys(assetAllocation),
                datasets: [{
                    data: Object.values(assetAllocation),
                    backgroundColor: Object.values(colors)
                }]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'top' } }
            }
        });

        resultContainer.style.display = 'block';
        resultContainer.scrollIntoView({ behavior: 'smooth' });
    });

    retryBtn.addEventListener('click', function () {
        form.reset();
        resultContainer.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
