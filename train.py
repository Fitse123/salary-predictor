import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import LabelEncoder
import pickle

# Load the dataset
df = pd.read_csv('hiring.csv')

# Clean column names (remove spaces and special characters)
df.columns = ['experience', 'test_score', 'interview_score', 'salary']

# Handle missing values
df['experience'].fillna('zero', inplace=True)  # Replace empty experience with 'zero'
df['test_score'].fillna(df['test_score'].median(), inplace=True)  # Replace missing test scores with median

# Convert textual experience to numerical values
experience_map = {
    'zero': 0,
    'five': 5,
    'two': 2,
    'seven': 7,
    'three': 3,
    'ten': 10,
    'eleven': 11
}
df['experience'] = df['experience'].map(experience_map)

# Define independent (X) and dependent (y) variables
X = df[['experience', 'test_score', 'interview_score']]
y = df['salary']

# Train the model
model = LinearRegression()
model.fit(X, y)

# Save the model to disk
with open('salary_prediction_model.pkl', 'wb') as file:
    pickle.dump(model, file)

print("Model saved as salary_prediction_model.pkl")