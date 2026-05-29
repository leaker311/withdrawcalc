document.addEventListener('DOMContentLoaded', () => {
    // Register Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('Service Worker registered', reg))
                .catch(err => console.error('Service Worker registration failed', err));
        });
    }

    // Calculation Logic
    const inputs = document.querySelectorAll('.calc-input');
    const totalIncomeEl = document.getElementById('total-income');
    const totalExpensesEl = document.getElementById('total-expenses');
    const netResultEl = document.getElementById('net-result');

    const formatCurrency = (num) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(num);
    };

    const calculateTotals = () => {
        let totalIncome = 0;
        let totalExpenses = 0;

        // Sum Income
        document.querySelectorAll('[id^="inc-"]').forEach(input => {
            totalIncome += parseFloat(input.value) || 0;
        });

        // Sum Expenses
        document.querySelectorAll('[id^="exp-"]').forEach(input => {
            totalExpenses += parseFloat(input.value) || 0;
        });

        // Calculate Need (Expenses - Income)
        // If expenses are greater than income, the portfolio must cover the deficit.
        const withdrawalNeed = totalExpenses - totalIncome;

        // Update DOM
        totalIncomeEl.textContent = formatCurrency(totalIncome);
        totalExpensesEl.textContent = formatCurrency(totalExpenses);

        if (withdrawalNeed > 0) {
            netResultEl.textContent = formatCurrency(withdrawalNeed);
            netResultEl.className = 'result-value deficit';
            netResultEl.previousElementSibling.textContent = "Annual cash flow required from your investments.";
        } else {
            // Surplus situation
            netResultEl.textContent = formatCurrency(Math.abs(withdrawalNeed));
            netResultEl.className = 'result-value success';
            netResultEl.previousElementSibling.textContent = "You have an annual surplus. No portfolio withdrawal needed.";
        }
    };

    // Attach event listeners to all inputs for real-time updates
    inputs.forEach(input => {
        input.addEventListener('input', calculateTotals);
        // Clear default zero on focus for better UX
        input.addEventListener('focus', function() {
            if (this.value === '0') this.value = '';
        });
        input.addEventListener('blur', function() {
            if (this.value === '') this.value = '0';
            calculateTotals();
        });
    });

    // Initial calculation
    calculateTotals();
});