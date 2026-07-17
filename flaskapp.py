from flask import Flask, request, jsonify, render_template
import os

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get form data
        experience = float(request.form.get('experience', 0))
        test_score = float(request.form.get('test_score', 0))
        interview_score = float(request.form.get('interview_score', 0))
        
        # ✅ VALIDATION
        errors = []
        
        # Validate experience (0-34)
        if experience < 0 or experience > 34:
            errors.append("Experience must be between 0 and 34 years")
        
        # Validate test score (1-10)
        if test_score < 1 or test_score > 10:
            errors.append("Test score must be between 1 and 10")
        
        # Validate interview score (1-10)
        if interview_score < 1 or interview_score > 10:
            errors.append("Interview score must be between 1 and 10")
        
        # If there are errors, return them
        if errors:
            return jsonify({
                'status': 'error',
                'errors': errors
            }), 400
        
        # ✅ All validations passed - make prediction
        # Example prediction (replace with your model)
        base_salary = 30000
        experience_factor = 1500 * experience
        test_factor = 2000 * test_score
        interview_factor = 2500 * interview_score
        
        predicted_salary = base_salary + experience_factor + test_factor + interview_factor
        
        # Determine experience level
        if experience <= 2:
            level = "Entry Level"
            emoji = "🌱"
        elif experience <= 5:
            level = "Junior"
            emoji = "📈"
        elif experience <= 10:
            level = "Mid-Level"
            emoji = "🚀"
        elif experience <= 20:
            level = "Senior"
            emoji = "🏆"
        else:
            level = "Expert"
            emoji = "👑"
        
        # Determine score rating
        avg_score = (test_score + interview_score) / 2
        if avg_score >= 8:
            rating = "Outstanding ⭐"
        elif avg_score >= 6:
            rating = "Good 👍"
        elif avg_score >= 4:
            rating = "Average 📊"
        else:
            rating = "Needs Improvement 📚"
        
        return jsonify({
            'status': 'success',
            'predicted_salary': f'${predicted_salary:,.2f}',
            'experience': experience,
            'experience_level': f'{emoji} {level}',
            'test_score': test_score,
            'interview_score': interview_score,
            'average_score': round(avg_score, 1),
            'rating': rating,
            'message': f'{emoji} {level} position with {experience} years experience',
            'developer': 'Fitsum Belay (ID: 1406077)'
        })
        
    except ValueError:
        return jsonify({
            'status': 'error',
            'error': 'Invalid input: Please enter valid numbers'
        }), 400
        
    except Exception as e:
        return jsonify({
            'status': 'error',
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)