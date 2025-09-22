from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend integration

# Load the ML model
try:
    model = joblib.load('job_placement_model.pkl')
    model_loaded = True
except FileNotFoundError:
    print("Warning: ML model file not found. Using mock predictions.")
    model_loaded = False

@app.route('/')
def home():
    return jsonify({
        "message": "Launchpad ML Prediction Service",
        "status": "running",
        "model_loaded": model_loaded,
        "timestamp": datetime.now().isoformat()
    })

@app.route('/health')
def health_check():
    return jsonify({
        "status": "healthy",
        "model_loaded": model_loaded,
        "timestamp": datetime.now().isoformat()
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['age', 'gender', 'stream', 'internships', 'cgpa', 'history_of_backlogs']
        for field in required_fields:
            if field not in data:
                return jsonify({
                    "error": f"Missing required field: {field}",
                    "success": False
                }), 400

        # Extract and validate data
        age = int(data['age'])
        gender = data['gender']
        stream = data['stream']
        internships = int(data['internships'])
        cgpa = float(data['cgpa'])
        history_of_backlogs = int(data['history_of_backlogs'])

        # Validate ranges
        if not (18 <= age <= 30):
            return jsonify({
                "error": "Age must be between 18 and 30",
                "success": False
            }), 400

        if not (0 <= cgpa <= 10):
            return jsonify({
                "error": "CGPA must be between 0 and 10",
                "success": False
            }), 400

        if not (0 <= internships <= 5):
            return jsonify({
                "error": "Internships must be between 0 and 5",
                "success": False
            }), 400

        if not (0 <= history_of_backlogs <= 5):
            return jsonify({
                "error": "History of backlogs must be between 0 and 5",
                "success": False
            }), 400

        # Encode categorical variables
        gender_encoded = 1 if gender.lower() == 'male' else 0
        
        stream_mapping = {
            'civil': 0,
            'computer science': 1,
            'electrical': 2,
            'electronics and communication': 3,
            'information technology': 4,
            'mechanical': 5,
            'computer science engineering': 1,
            'information technology': 4,
            'electronics': 3
        }
        
        stream_lower = stream.lower()
        stream_encoded = stream_mapping.get(stream_lower, -1)

        if stream_encoded == -1:
            return jsonify({
                "error": f"Invalid stream: {stream}. Valid streams: {list(stream_mapping.keys())}",
                "success": False
            }), 400

        # Prepare input features
        input_features = np.array([[age, gender_encoded, stream_encoded, internships, cgpa, history_of_backlogs]])

        if model_loaded:
            # Make prediction using the loaded model
            prediction = model.predict(input_features)
            probability = model.predict_proba(input_features)[0] if hasattr(model, 'predict_proba') else [0.5, 0.5]
        else:
            # Mock prediction for development
            prediction = [1] if cgpa >= 7.0 and internships >= 1 and history_of_backlogs == 0 else [0]
            probability = [0.8, 0.2] if prediction[0] == 1 else [0.3, 0.7]

        # Calculate placement score
        placement_score = int(probability[1] * 100) if len(probability) > 1 else 50
        
        # Generate insights
        insights = generate_insights(age, gender, stream, internships, cgpa, history_of_backlogs, placement_score)
        
        result = {
            "prediction": int(prediction[0]),
            "placement_score": placement_score,
            "probability": {
                "not_placed": float(probability[0]),
                "placed": float(probability[1]) if len(probability) > 1 else float(probability[0])
            },
            "insights": insights,
            "success": True,
            "timestamp": datetime.now().isoformat()
        }

        return jsonify(result)

    except ValueError as e:
        return jsonify({
            "error": f"Invalid input data: {str(e)}",
            "success": False
        }), 400
    except Exception as e:
        return jsonify({
            "error": f"Prediction failed: {str(e)}",
            "success": False
        }), 500

@app.route('/predict/batch', methods=['POST'])
def predict_batch():
    try:
        data = request.get_json()
        students = data.get('students', [])
        
        if not students:
            return jsonify({
                "error": "No students data provided",
                "success": False
            }), 400

        results = []
        for student in students:
            try:
                # Process each student
                prediction_result = predict_single_student(student)
                results.append(prediction_result)
            except Exception as e:
                results.append({
                    "error": str(e),
                    "success": False
                })

        return jsonify({
            "results": results,
            "total_students": len(students),
            "success": True,
            "timestamp": datetime.now().isoformat()
        })

    except Exception as e:
        return jsonify({
            "error": f"Batch prediction failed: {str(e)}",
            "success": False
        }), 500

def predict_single_student(student_data):
    """Helper function to predict for a single student"""
    age = int(student_data['age'])
    gender = student_data['gender']
    stream = student_data['stream']
    internships = int(student_data['internships'])
    cgpa = float(student_data['cgpa'])
    history_of_backlogs = int(student_data['history_of_backlogs'])

    gender_encoded = 1 if gender.lower() == 'male' else 0
    
    stream_mapping = {
        'civil': 0, 'computer science': 1, 'electrical': 2,
        'electronics and communication': 3, 'information technology': 4, 'mechanical': 5
    }
    stream_encoded = stream_mapping.get(stream.lower(), 1)

    input_features = np.array([[age, gender_encoded, stream_encoded, internships, cgpa, history_of_backlogs]])

    if model_loaded:
        prediction = model.predict(input_features)
        probability = model.predict_proba(input_features)[0] if hasattr(model, 'predict_proba') else [0.5, 0.5]
    else:
        prediction = [1] if cgpa >= 7.0 and internships >= 1 and history_of_backlogs == 0 else [0]
        probability = [0.8, 0.2] if prediction[0] == 1 else [0.3, 0.7]

    placement_score = int(probability[1] * 100) if len(probability) > 1 else 50
    
    return {
        "student_id": student_data.get('id', 'unknown'),
        "prediction": int(prediction[0]),
        "placement_score": placement_score,
        "success": True
    }

def generate_insights(age, gender, stream, internships, cgpa, history_of_backlogs, placement_score):
    """Generate insights based on student data"""
    insights = []
    
    if cgpa >= 8.0:
        insights.append("Excellent academic performance! Your high CGPA significantly improves placement chances.")
    elif cgpa >= 7.0:
        insights.append("Good academic performance. Consider improving CGPA for better opportunities.")
    else:
        insights.append("Consider focusing on improving your CGPA to increase placement chances.")
    
    if internships >= 2:
        insights.append("Great practical experience! Multiple internships show strong industry exposure.")
    elif internships == 1:
        insights.append("Good start with internships. Consider gaining more practical experience.")
    else:
        insights.append("Consider doing internships to gain practical experience and improve placement chances.")
    
    if history_of_backlogs == 0:
        insights.append("Clean academic record! No backlogs significantly improve your profile.")
    else:
        insights.append("Work on clearing any remaining backlogs to improve your academic standing.")
    
    if stream.lower() in ['computer science', 'information technology']:
        insights.append("Strong demand for your field! Tech roles have excellent placement opportunities.")
    
    if placement_score >= 80:
        insights.append("High placement probability! Focus on interview preparation and skill development.")
    elif placement_score >= 60:
        insights.append("Good placement chances. Work on improving weak areas identified.")
    else:
        insights.append("Focus on skill development and academic improvement to increase placement chances.")
    
    return insights

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
