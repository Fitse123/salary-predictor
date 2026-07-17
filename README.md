# 💰 Salary Predictor AI

An AI-powered salary prediction system that estimates salaries based on years of experience, test scores, and interview scores.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-2.3.3-green.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## 📋 Overview

This application uses Machine Learning to predict salaries based on three key factors:
- **Years of Experience** (0-34 years)
- **Test Score** (1-10)
- **Interview Score** (1-10)

## 🎯 Features

- ✅ Real-time salary prediction
- ✅ Interactive slider for experience
- ✅ Score validation (1-10 range)
- ✅ Beautiful, responsive UI
- ✅ Experience level classification
- ✅ Score rating system

## 🚀 Quick Start

### Prerequisites
- Python 3.8+

### Installation

```bash
# Clone the repository
git clone https://github.com/Fitse123/salary-predictor.git
cd salary-predictor

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the application
python app.py

📊 How It Works
Input Parameters
Parameter	        Range	                Description
Years of Experience	0 - 34	                Professional work experience in years
Test Score	        1 - 10	                Technical assessment score
Interview Score	        1 - 10	                Interview performance score
Salary Calculation
The salary is calculated using:


Salary = Base Salary + Experience Factor + Test Factor + Interview Factor
Where:

Base Salary: $30,000

Experience Factor: $1,500 × Years of Experience

Test Factor: $2,000 × Test Score

Interview Factor: $2,500 × Interview Score

Experience Levels
Years	Level	Emoji
0 - 2	Entry Level	🌱
3 - 5	Junior	📈
6 - 10	Mid-Level	🚀
11 - 20	Senior	🏆
21 - 34	Expert	👑
🛠️ Built With
Flask - Web framework

HTML/CSS - Frontend design

JavaScript - Interactive UI

Machine Learning - Salary prediction logic

📁 Project Structure

salary-predictor/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── README.md             # Documentation
├── .gitignore            # Git ignore file
├── static/
│   ├── style.css         # All styles
│   └── script.js         # All JavaScript
└── templates/
    └── index.html        # HTML structure

Main Interface
Clean, modern interface with input fields and prediction button

Prediction Result
Displays predicted salary with detailed breakdown


👤 Author
Fitsum Belay

GitHub: @Fitse123


🙏 Acknowledgments
Built as a demonstration project

Inspired by real-world salary prediction scenarios

📞 Contact
Questions or feedback? Feel free to reach out!

⭐ Star this repo if you find it helpful!

