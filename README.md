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

## 📁 Project Structure

salary-prediction_model/
├── app.py                 # Flask application
├── requirements.txt       # Python dependencies
├── README.md             # Documentation
├── .gitignore            # Git ignore file
├── static/
│   ├── style.css         # All styles
│   └── script.js         # All JavaScript
└── templates/
    └── index.html        # HTML structure
