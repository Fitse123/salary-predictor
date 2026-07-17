/**
 * ========================================
 * Salary Predictor - Main JavaScript
 * ========================================
 * Owner: Fitsum Belay (ID: 1406077)
 * ========================================
 */

// ========================================
// DOM Elements
// ========================================
const form = document.getElementById('predictionForm');
const experienceInput = document.getElementById('experience');
const experienceDisplay = document.getElementById('experienceDisplay');
const testScoreInput = document.getElementById('test_score');
const interviewScoreInput = document.getElementById('interview_score');
const resultDiv = document.getElementById('result');
const predictBtn = document.getElementById('predictBtn');

// Error elements
const experienceError = document.getElementById('experienceError');
const testError = document.getElementById('testError');
const interviewError = document.getElementById('interviewError');

// ========================================
// Update Experience Display
// ========================================
function updateExperienceDisplay(value) {
    experienceDisplay.textContent = value + ' years';
}

// ========================================
// Validate Score (1-10)
// ========================================
function validateScore(input) {
    const value = parseFloat(input.value);
    const errorDiv = input.id === 'test_score' ? testError : interviewError;
    
    if (isNaN(value) || value < 1 || value > 10) {
        errorDiv.classList.add('show');
        input.classList.add('error');
        input.classList.remove('success');
        return false;
    } else {
        errorDiv.classList.remove('show');
        input.classList.remove('error');
        input.classList.add('success');
        return true;
    }
}

// ========================================
// Validate All Fields
// ========================================
function validateAllFields() {
    let hasError = false;
    
    // Validate experience (0-34)
    const experience = parseFloat(experienceInput.value);
    if (experience < 0 || experience > 34) {
        experienceError.classList.add('show');
        hasError = true;
    } else {
        experienceError.classList.remove('show');
    }
    
    // Validate test score (1-10)
    const testScore = parseFloat(testScoreInput.value);
    if (isNaN(testScore) || testScore < 1 || testScore > 10) {
        testError.classList.add('show');
        testScoreInput.classList.add('error');
        hasError = true;
    } else {
        testError.classList.remove('show');
        testScoreInput.classList.remove('error');
    }
    
    // Validate interview score (1-10)
    const interviewScore = parseFloat(interviewScoreInput.value);
    if (isNaN(interviewScore) || interviewScore < 1 || interviewScore > 10) {
        interviewError.classList.add('show');
        interviewScoreInput.classList.add('error');
        hasError = true;
    } else {
        interviewError.classList.remove('show');
        interviewScoreInput.classList.remove('error');
    }
    
    return !hasError;
}

// ========================================
// Show Error Result
// ========================================
function showError(message) {
    resultDiv.style.display = 'block';
    resultDiv.className = 'result error';
    resultDiv.innerHTML = `
        <h4 style="color: #fca5a5;">❌ Error</h4>
        <p style="color: #fca5a5;">${message}</p>
    `;
}

// ========================================
// Show Success Result
// ========================================
function showSuccess(data) {
    resultDiv.style.display = 'block';
    resultDiv.className = 'result success';
    resultDiv.innerHTML = `
        <div style="text-align: center; margin-bottom: 10px;">
            <span style="font-size: 0.9rem; color: #6ee7b7;">Predicted Salary</span>
            <div class="salary">${data.predicted_salary}</div>
        </div>
        <div class="details">
            <div class="detail-item">
                <div class="label">📅 Experience</div>
                <div class="value">${data.experience} years</div>
            </div>
            <div class="detail-item">
                <div class="label">📊 Level</div>
                <div class="value">${data.experience_level}</div>
            </div>
            <div class="detail-item">
                <div class="label">📝 Test Score</div>
                <div class="value">${data.test_score}/10</div>
            </div>
            <div class="detail-item">
                <div class="label">🗣️ Interview Score</div>
                <div class="value">${data.interview_score}/10</div>
            </div>
        </div>
        <div class="rating">
            ⭐ Average Score: ${data.average_score}/10 • ${data.rating}
        </div>
        <div style="text-align: center; margin-top: 10px; color: #6ee7b7; font-size: 0.9rem;">
            ${data.message}
        </div>
    `;
}

// ========================================
// Handle Form Submission
// ========================================
async function handleSubmit(e) {
    e.preventDefault();
    
    // Hide previous results
    resultDiv.style.display = 'none';
    
    // Validate all fields
    if (!validateAllFields()) {
        showError('Please fix the errors above and try again.');
        return;
    }
    
    // Disable button and show loading state
    predictBtn.disabled = true;
    predictBtn.textContent = '⏳ Predicting...';
    
    const formData = new FormData(form);
    
    try {
        const response = await fetch('/predict', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.status === 'error') {
            showError(data.error || 'Something went wrong. Please try again.');
        } else {
            showSuccess(data);
        }
    } catch (error) {
        showError('Network error: ' + error.message);
    } finally {
        // Re-enable button
        predictBtn.disabled = false;
        predictBtn.textContent = '🔮 Predict Salary';
    }
}

// ========================================
// Event Listeners
// ========================================

// Experience slider
experienceInput.addEventListener('input', function() {
    updateExperienceDisplay(this.value);
});

// Test score validation
testScoreInput.addEventListener('input', function() {
    validateScore(this);
});

// Interview score validation
interviewScoreInput.addEventListener('input', function() {
    validateScore(this);
});

// Form submission
form.addEventListener('submit', handleSubmit);

// ========================================
// Auto-validate on page load
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    validateScore(testScoreInput);
    validateScore(interviewScoreInput);
});

// ========================================
// Keyboard shortcut: Enter key to submit
// ========================================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
        const activeElement = document.activeElement;
        if (activeElement && (activeElement.type === 'number' || activeElement.type === 'range')) {
            e.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
    }
});

// ========================================
// Console greeting (developer info)
// ========================================
console.log('%c💰 Salary Predictor AI', 'font-size: 20px; font-weight: bold; color: #4f46e5;');
console.log('%c👑 Developed by: Fitsum Belay (ID: 1406077)', 'font-size: 14px; color: #94a3b8;');
console.log('%c🚀 Built with Flask & Machine Learning', 'font-size: 12px; color: #64748b;');