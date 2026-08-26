import os
import time
import math
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv

import seed_data
from ml_engine import (
    calculate_learning_gap_score,
    predict_learning_level_with_random_forest,
    generate_synthetic_dataset,
    ML_BENCHMARK_METRICS
)

frontend_dist = os.path.abspath(os.path.join(os.path.dirname(__file__), '../frontend/dist'))
app = Flask(__name__, static_folder=frontend_dist)
CORS(app)

# In-Memory Database Store (Initialized from Seed Data)
users = list(seed_data.INITIAL_USERS)
subjects = list(seed_data.INITIAL_SUBJECTS)
topics = list(seed_data.INITIAL_TOPICS)
questions = list(seed_data.INITIAL_QUESTIONS)
assessments = list(seed_data.INITIAL_ASSESSMENTS)
attempts = list(seed_data.INITIAL_STUDENT_ATTEMPTS)
learning_gaps = list(seed_data.INITIAL_LEARNING_GAPS)
recommendations = list(seed_data.INITIAL_RECOMMENDATIONS)

# Lazy Gemini AI Client Initialization
gemini_client = None

def get_gemini_client():
    global gemini_client
    api_key = os.environ.get("GEMINI_API_KEY")
    if gemini_client is None and api_key:
        try:
            from google import genai
            gemini_client = genai.Client(api_key=api_key)
        except Exception as e:
            print("Failed to initialize Gemini Client:", e)
    return gemini_client


# ----------------------------------------------------
# AUTHENTICATION ENDPOINTS
# ----------------------------------------------------
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok', 'engine': 'RandomForestClassifier', 'backend': 'Python Flask'})


@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = (data.get('email') or '').strip().lower()
    role = 'ADMIN' if data.get('role') == 'ADMIN' else 'STUDENT'
    
    if not email:
        fallback = users[0]
        return jsonify({'token': f"mock-jwt-token-{fallback['id']}", 'user': fallback})
        
    user = next((u for u in users if u['email'].lower() == email), None)
    if not user:
        username = email.split('@')[0]
        formatted_name = ' '.join(word.capitalize() for word in username.replace('.', ' ').replace('_', ' ').split())
        rand_num = int(1000 + (time.time() * 1000) % 9000)
        student_id = f"FAC-{rand_num}" if role == 'ADMIN' else f"STU-{rand_num}"
        
        user = {
            'id': f"user_{int(time.time()*1000)}",
            'name': formatted_name or 'Logged In User',
            'email': email,
            'role': role,
            'department': 'Computer Science & Engineering',
            'year': 3,
            'semester': 5,
            'studentId': student_id
        }
        users.insert(0, user)
        
    return jsonify({'token': f"mock-jwt-token-{user['id']}", 'user': user})


@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    name = data.get('name') or 'New User'
    email = data.get('email') or f"user_{int(time.time()*1000)}@university.edu"
    role = 'ADMIN' if data.get('role') == 'ADMIN' else 'STUDENT'
    department = data.get('department') or 'Computer Science & Engineering'
    year = int(data.get('year') or 3)
    semester = int(data.get('semester') or 5)
    rand_num = int(1000 + (time.time() * 1000) % 9000)
    student_id = f"FAC-{rand_num}" if role == 'ADMIN' else f"STU-{rand_num}"

    new_user = {
        'id': f"user_{int(time.time()*1000)}",
        'name': name,
        'email': email,
        'role': role,
        'department': department,
        'year': year,
        'semester': semester,
        'studentId': student_id
    }
    users.append(new_user)
    return jsonify({'token': f"mock-jwt-token-{new_user['id']}", 'user': new_user}), 201


@app.route('/api/auth/me', methods=['GET'])
def get_me():
    user_id = request.args.get('userId', 'user_student_1')
    user = next((u for u in users if u['id'] == user_id), users[0])
    return jsonify({'user': user})


@app.route('/api/users', methods=['GET'])
def get_users():
    return jsonify({'users': users})


# ----------------------------------------------------
# SUBJECTS & TOPICS
# ----------------------------------------------------
@app.route('/api/subjects', methods=['GET', 'POST'])
def handle_subjects():
    if request.method == 'GET':
        enriched = []
        for s in subjects:
            item = dict(s)
            item['topicCount'] = len([t for t in topics if t['subjectId'] == s['id']])
            item['questionCount'] = len([q for q in questions if q['subjectId'] == s['id']])
            enriched.append(item)
        return jsonify({'subjects': enriched})
    else:
        data = request.get_json() or {}
        new_subj = {
            'id': f"subj_{int(time.time()*1000)}",
            'name': data.get('name'),
            'code': data.get('code'),
            'description': data.get('description'),
            'iconName': data.get('iconName') or 'BookOpen'
        }
        subjects.append(new_subj)
        return jsonify({'subject': new_subj}), 201


@app.route('/api/subjects/<subject_id>', methods=['GET'])
def get_subject_detail(subject_id):
    subject = next((s for s in subjects if s['id'] == subject_id), None)
    if not subject:
        return jsonify({'error': 'Subject not found'}), 404
    subject_topics = [t for t in topics if t['subjectId'] == subject['id']]
    return jsonify({'subject': subject, 'topics': subject_topics})


@app.route('/api/subjects/<subject_id>/topics', methods=['GET'])
def get_subject_topics(subject_id):
    subject_topics = [t for t in topics if t['subjectId'] == subject_id]
    return jsonify({'topics': subject_topics})


@app.route('/api/topics', methods=['GET', 'POST'])
def handle_topics():
    if request.method == 'GET':
        return jsonify({'topics': topics})
    else:
        data = request.get_json() or {}
        subject_id = data.get('subjectId')
        new_topic = {
            'id': f"top_{int(time.time()*1000)}",
            'subjectId': subject_id,
            'name': data.get('name'),
            'description': data.get('description'),
            'difficulty': float(data.get('difficulty') or 0.5),
            'orderIndex': len([t for t in topics if t['subjectId'] == subject_id]) + 1,
            'prerequisites': data.get('prerequisites') or [],
            'keyConcepts': data.get('keyConcepts') or [],
        }
        topics.append(new_topic)
        return jsonify({'topic': new_topic}), 201


# ----------------------------------------------------
# QUESTIONS ENDPOINTS
# ----------------------------------------------------
@app.route('/api/questions', methods=['GET', 'POST'])
def handle_questions():
    if request.method == 'GET':
        subject_id = request.args.get('subjectId')
        topic_id = request.args.get('topicId')
        filtered = questions
        if subject_id:
            filtered = [q for q in filtered if q['subjectId'] == subject_id]
        if topic_id:
            filtered = [q for q in filtered if q['topicId'] == topic_id]
        return jsonify({'questions': filtered})
    else:
        data = request.get_json() or {}
        difficulty = data.get('difficulty') or 'Medium'
        diff_score = 0.85 if difficulty == 'Hard' else (0.6 if difficulty == 'Medium' else 0.3)

        new_q = {
            'id': f"q_{int(time.time()*1000)}",
            'topicId': data.get('topicId'),
            'subjectId': data.get('subjectId'),
            'question': data.get('question'),
            'codeSnippet': data.get('codeSnippet'),
            'optionA': data.get('optionA'),
            'optionB': data.get('optionB'),
            'optionC': data.get('optionC'),
            'optionD': data.get('optionD'),
            'correctAnswer': data.get('correctAnswer'),
            'explanation': data.get('explanation') or 'Correct Answer',
            'difficulty': difficulty,
            'difficultyScore': diff_score,
        }
        questions.append(new_q)
        return jsonify({'question': new_q}), 201


# ----------------------------------------------------
# ASSESSMENTS & ATTEMPTS
# ----------------------------------------------------
@app.route('/api/assessments', methods=['GET', 'POST'])
def handle_assessments():
    if request.method == 'GET':
        return jsonify({'assessments': assessments})
    else:
        data = request.get_json() or {}
        q_ids = data.get('questionIds') or []
        new_asmt = {
            'id': f"asmt_{int(time.time()*1000)}",
            'subjectId': data.get('subjectId'),
            'title': data.get('title'),
            'description': data.get('description') or '',
            'durationMinutes': int(data.get('durationMinutes') or 15),
            'totalMarks': int(data.get('totalMarks') or (len(q_ids) * 5 if q_ids else 50)),
            'passingPercentage': 60,
            'topicIds': data.get('topicIds') or [],
            'questionIds': q_ids,
            'createdAt': datetime.now().strftime('%Y-%m-%d'),
            'isDiagnostic': True,
        }
        assessments.append(new_asmt)
        return jsonify({'assessment': new_asmt}), 201


@app.route('/api/assessments/<assessment_id>', methods=['GET'])
def get_assessment(assessment_id):
    asmt = next((a for a in assessments if a['id'] == assessment_id), None)
    if not asmt:
        return jsonify({'error': 'Assessment not found'}), 404
    asmt_questions = [q for q in questions if q['id'] in asmt['questionIds']]
    return jsonify({'assessment': asmt, 'questions': asmt_questions})


@app.route('/api/assessments/<assessment_id>/submit', methods=['POST'])
def submit_assessment(assessment_id):
    data = request.get_json() or {}
    student_id = data.get('studentId')
    submitted_answers = data.get('answers') or []
    time_spent_sec = data.get('timeSpentSec') or 450

    asmt = next((a for a in assessments if a['id'] == assessment_id), None)
    if not asmt:
        return jsonify({'error': 'Assessment not found'}), 404

    student = next((u for u in users if u['id'] == student_id), users[0])
    subject = next((s for s in subjects if s['id'] == asmt['subjectId']), None)

    evaluated_answers = []
    correct_count = 0
    topic_bucket = {}

    for ans in submitted_answers:
        q_id = ans.get('questionId')
        sel_ans = ans.get('selectedAnswer')
        t_sec = ans.get('timeTakenSec') or 30

        q = next((item for item in questions if item['id'] == q_id), None)
        if not q:
            continue

        is_correct = (sel_ans == q['correctAnswer'])
        if is_correct:
            correct_count += 1

        evaluated_answers.append({
            'questionId': q['id'],
            'selectedAnswer': sel_ans,
            'isCorrect': is_correct,
            'timeTakenSec': t_sec,
            'topicId': q['topicId']
        })

        top_id = q['topicId']
        if top_id not in topic_bucket:
            topic_bucket[top_id] = {'total': 0, 'correct': 0, 'totalTime': 0, 'totalDiff': 0}
        topic_bucket[top_id]['total'] += 1
        if is_correct:
            topic_bucket[top_id]['correct'] += 1
        topic_bucket[top_id]['totalTime'] += t_sec
        topic_bucket[top_id]['totalDiff'] += q['difficultyScore']

    total_questions = len(evaluated_answers) or 1
    percentage = round((correct_count / total_questions) * 100, 1)
    score = int(round((percentage / 100.0) * asmt['totalMarks']))

    topic_results = []
    generated_recommendations = []

    for top_id, t_data in topic_bucket.items():
        topic_obj = next((t for t in topics if t['id'] == top_id), None)
        topic_name = topic_obj['name'] if topic_obj else 'Concept'
        accuracy = round((t_data['correct'] / t_data['total']) * 100, 1)
        avg_time = round(t_data['totalTime'] / t_data['total'], 1)
        avg_diff = round(t_data['totalDiff'] / t_data['total'], 2)

        prev_gap = next((g for g in learning_gaps if g['studentId'] == student['id'] and g['topicId'] == top_id), None)
        historical_perf = prev_gap['topicAccuracy'] if prev_gap else accuracy
        consistency = max(0.2, min(0.95, 1.0 - abs(accuracy - historical_perf) / 100.0)) if prev_gap else 0.7

        ml_prediction = predict_learning_level_with_random_forest({
            'average_score': percentage,
            'previous_score': historical_perf,
            'topic_accuracy': accuracy,
            'attempt_count': (prev_gap['attemptCount'] if prev_gap else 0) + 1,
            'difficulty_score': avg_diff,
            'time_taken_sec': avg_time,
            'incorrect_attempts': t_data['total'] - t_data['correct'],
            'consistency_score': consistency
        })

        topic_result = {
            'topicId': top_id,
            'topicName': topic_name,
            'subjectId': asmt['subjectId'],
            'totalQuestions': t_data['total'],
            'correctQuestions': t_data['correct'],
            'accuracyPercentage': accuracy,
            'averageTimeSec': avg_time,
            'averageDifficulty': avg_diff,
            'learningLevel': ml_prediction['learning_level'],
            'gapScore': ml_prediction['gap_score'],
            'historicalPerformance': historical_perf,
            'consistencyScore': consistency,
        }
        topic_results.append(topic_result)

        existing_gap_idx = next((i for i, g in enumerate(learning_gaps) if g['studentId'] == student['id'] and g['topicId'] == top_id), -1)
        new_gap_record = {
            'id': prev_gap['id'] if prev_gap else f"gap_{int(time.time()*1000)}_{top_id}",
            'studentId': student['id'],
            'subjectId': asmt['subjectId'],
            'subjectName': subject['name'] if subject else 'Subject',
            'topicId': top_id,
            'topicName': topic_name,
            'gapScore': ml_prediction['gap_score'],
            'learningLevel': ml_prediction['learning_level'],
            'topicAccuracy': accuracy,
            'historicalPerformance': historical_perf,
            'difficultyScore': avg_diff,
            'consistencyScore': consistency,
            'attemptCount': (prev_gap['attemptCount'] if prev_gap else 0) + 1,
            'lastAssessedAt': datetime.now().strftime('%Y-%m-%d'),
            'priority': 1 if ml_prediction['learning_level'] == 'Critical' else (2 if ml_prediction['learning_level'] == 'Weak' else 3),
            'trend': 'improving' if accuracy > historical_perf else ('declining' if accuracy < historical_perf else 'stagnant'),
        }

        if existing_gap_idx >= 0:
            learning_gaps[existing_gap_idx] = new_gap_record
        else:
            learning_gaps.append(new_gap_record)

        if ml_prediction['learning_level'] in ['Critical', 'Weak']:
            rec = {
                'id': f"rec_{int(time.time()*1000)}_{top_id}",
                'studentId': student['id'],
                'topicId': top_id,
                'topicName': topic_name,
                'subjectName': subject['name'] if subject else 'Computer Science',
                'title': f"Master {topic_name} Fundamentals & Problem Solving",
                'description': f"Diagnostic revealed accuracy of {accuracy}% on {topic_name}. Priority remediation required.",
                'actionSteps': [
                    f"1. Study {topic_name} core prerequisites & memory characteristics.",
                    f"2. Walk through standard algorithm invariants and operations step-by-step.",
                    f"3. Solve 5 interactive practice drills with instant feedback.",
                    f"4. Take the {topic_name} reassessment checkpoint.",
                ],
                'priority': 'High' if ml_prediction['learning_level'] == 'Critical' else 'Medium',
                'status': 'Pending',
                'recommendedPath': [
                    f"{topic_name} Basics",
                    "Core Operations",
                    "Edge Cases",
                    "Interactive Drills",
                    "Reassessment",
                ],
                'createdAt': datetime.now().strftime('%Y-%m-%d'),
            }
            generated_recommendations.append(rec)

            rec_idx = next((i for i, r in enumerate(recommendations) if r['studentId'] == student['id'] and r['topicId'] == top_id), -1)
            if rec_idx >= 0:
                recommendations[rec_idx] = rec
            else:
                recommendations.insert(0, rec)

    topic_results.sort(key=lambda x: x['gapScore'], reverse=True)
    gaps_found = [r['topicName'] for r in topic_results if r['learningLevel'] in ['Critical', 'Weak']]
    major_gap = gaps_found[0] if len(gaps_found) > 0 else None
    secondary_gap = gaps_found[1] if len(gaps_found) > 1 else None

    new_attempt = {
        'id': f"att_{int(time.time()*1000)}",
        'studentId': student['id'],
        'studentName': student['name'],
        'assessmentId': assessment_id,
        'assessmentTitle': asmt['title'],
        'subjectId': asmt['subjectId'],
        'subjectName': subject['name'] if subject else 'Subject',
        'score': score,
        'totalMarks': asmt['totalMarks'],
        'percentage': percentage,
        'completedAt': datetime.now().isoformat(),
        'timeSpentSec': int(time_spent_sec),
        'answers': evaluated_answers,
        'topicResults': topic_results,
        'majorGap': major_gap,
        'secondaryGap': secondary_gap,
        'recommendations': generated_recommendations,
    }

    attempts.insert(0, new_attempt)

    return jsonify({
        'attempt': new_attempt,
        'topicResults': topic_results,
        'recommendations': generated_recommendations
    }), 201


@app.route('/api/attempts', methods=['GET'])
def get_attempts():
    student_id = request.args.get('studentId')
    filtered = attempts
    if student_id:
        filtered = [a for a in filtered if a['studentId'] == student_id]
    return jsonify({'attempts': filtered})


@app.route('/api/attempts/<attempt_id>', methods=['GET'])
def get_attempt_detail(attempt_id):
    attempt = next((a for a in attempts if a['id'] == attempt_id), None)
    if not attempt:
        return jsonify({'error': 'Attempt not found'}), 404
    return jsonify({'attempt': attempt})


# ----------------------------------------------------
# LEARNING GAPS & RECOMMENDATIONS
# ----------------------------------------------------
@app.route('/api/ai/learning-gaps', methods=['GET'])
def get_learning_gaps():
    student_id = request.args.get('studentId')
    filtered = learning_gaps
    if student_id:
        filtered = [g for g in filtered if g['studentId'] == student_id]
    filtered.sort(key=lambda x: x['gapScore'], reverse=True)
    return jsonify({'learningGaps': filtered})


@app.route('/api/ai/recommendations', methods=['GET'])
def get_recommendations():
    student_id = request.args.get('studentId')
    filtered = recommendations
    if student_id:
        filtered = [r for r in filtered if r['studentId'] == student_id]
    return jsonify({'recommendations': filtered})


@app.route('/api/ai/recommendations/<rec_id>/status', methods=['POST'])
def update_recommendation_status(rec_id):
    data = request.get_json() or {}
    status = data.get('status')
    rec = next((r for r in recommendations if r['id'] == rec_id), None)
    if rec:
        rec['status'] = status
        return jsonify({'recommendation': rec})
    return jsonify({'error': 'Recommendation not found'}), 404


@app.route('/api/ai/predict-gap', methods=['POST'])
def predict_gap():
    input_data = request.get_json() or {}
    result = predict_learning_level_with_random_forest(input_data)
    return jsonify({'prediction': result})


@app.route('/api/ai/gemini-tutor', methods=['POST'])
def gemini_tutor():
    data = request.get_json() or {}
    topic_name = data.get('topicName', 'Concept')
    accuracy = data.get('accuracy', 40)
    current_gap = data.get('currentGap', 'Weak')
    student_question = data.get('studentQuestion', '')

    client = get_gemini_client()
    if not client:
        fallback_text = (
            f"Here is a guided explanation for **{topic_name}**:\n\n"
            f"1. **Core Concept**: Focus on understanding the primary data invariant and why standard operations like traversal and insertion require careful pointer/index tracking.\n"
            f"2. **Common Trap**: Watch out for off-by-one errors and boundary conditions (empty buffer, single node list).\n"
            f"3. **Action Rule**: Write out 3 test cases on paper before coding: empty case, single element, and full capacity."
        )
        return jsonify({'tutorResponse': fallback_text, 'isFallback': True})

    try:
        prompt = f"""You are an expert Computer Science Professor and AI Learning Specialist in a Student Learning Gap Detection System.
A student is struggling with the topic: "{topic_name}".
Current Topic Accuracy: {accuracy}%
Detected Learning Gap Level: {current_gap}
Student Question / Context: {student_question or 'Explain why this concept is challenging and provide a 3-step intuitive mental model to master it.'}

Provide a concise, highly intuitive, encouraging explanation with:
1. "The Intuition (Mental Model)"
2. "The #1 Pitfall Students Make"
3. "Actionable 3-Step Practice Rule"
Keep it under 300 words, direct, and pedagogical."""

        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt
        )
        return jsonify({
            'tutorResponse': response.text or 'Study the fundamental operations and practice edge cases.',
            'isFallback': False
        })
    except Exception as e:
        print("Gemini API Error:", e)
        fallback_text = f"For **{topic_name}**, remember to isolate each operation into basic invariant checks. Review the step-by-step visual trace before attempting timed problems."
        return jsonify({'tutorResponse': fallback_text, 'isFallback': True})


# ----------------------------------------------------
# ML LAB & DATASET ENDPOINTS
# ----------------------------------------------------
@app.route('/api/ml/dataset', methods=['GET'])
def get_ml_dataset():
    count = int(request.args.get('count') or 250)
    dataset = generate_synthetic_dataset(count)
    return jsonify({'dataset': dataset, 'metrics': ML_BENCHMARK_METRICS})


@app.route('/api/ml/metrics', methods=['GET'])
def get_ml_metrics():
    return jsonify({'metrics': ML_BENCHMARK_METRICS})


# ----------------------------------------------------
# ANALYTICS & DASHBOARD AGGREGATIONS
# ----------------------------------------------------
@app.route('/api/students/dashboard', methods=['GET'])
def student_dashboard():
    user_id = request.args.get('studentId', 'user_student_1')
    student_attempts = [a for a in attempts if a['studentId'] == user_id]
    student_gaps = [g for g in learning_gaps if g['studentId'] == user_id]
    student_recs = [r for r in recommendations if r['studentId'] == user_id]

    overall_score = (
        int(round(sum(a['percentage'] for a in student_attempts) / len(student_attempts)))
        if student_attempts else 68
    )

    strong_topics = [g['topicName'] for g in student_gaps if g['learningLevel'] == 'Strong']
    weak_topics = [g['topicName'] for g in student_gaps if g['learningLevel'] == 'Weak']
    critical_topics = [g['topicName'] for g in student_gaps if g['learningLevel'] == 'Critical']

    return jsonify({
        'overallScore': overall_score,
        'learningProgress': 12,
        'completedAssessmentsCount': len(student_attempts),
        'weakTopicsCount': len(weak_topics) + len(critical_topics),
        'strongTopics': strong_topics,
        'weakTopics': weak_topics,
        'criticalTopics': critical_topics,
        'learningGaps': student_gaps,
        'recentAttempts': student_attempts[:5],
        'recommendations': student_recs[:4],
    })


@app.route('/api/admin/cohort-analytics', methods=['GET'])
def cohort_analytics():
    total_students = len([u for u in users if u['role'] == 'STUDENT'])
    total_assessments = len(assessments)
    total_questions = len(questions)
    avg_cohort_score = (
        int(round(sum(a['percentage'] for a in attempts) / len(attempts)))
        if attempts else 71
    )

    topic_analysis = []
    for top in topics:
        topic_gaps = [g for g in learning_gaps if g['topicId'] == top['id']]
        critical_count = len([g for g in topic_gaps if g['learningLevel'] == 'Critical'])
        weak_count = len([g for g in topic_gaps if g['learningLevel'] == 'Weak'])
        strong_count = len([g for g in topic_gaps if g['learningLevel'] == 'Strong'])
        avg_accuracy = (
            int(round(sum(g['topicAccuracy'] for g in topic_gaps) / len(topic_gaps)))
            if topic_gaps else 65
        )

        subj_obj = next((s for s in subjects if s['id'] == top['subjectId']), None)
        topic_analysis.append({
            'topicId': top['id'],
            'topicName': top['name'],
            'subjectId': top['subjectId'],
            'subjectName': subj_obj['name'] if subj_obj else 'Subject',
            'criticalCount': critical_count,
            'weakCount': weak_count,
            'strongCount': strong_count,
            'avgAccuracy': avg_accuracy,
            'riskLevel': 'High Risk' if avg_accuracy < 45 else ('Moderate Risk' if avg_accuracy < 65 else 'Healthy'),
        })

    return jsonify({
        'totalStudents': total_students,
        'totalAssessments': total_assessments,
        'totalQuestions': total_questions,
        'avgCohortScore': avg_cohort_score,
        'topicAnalysis': topic_analysis,
        'recentAttempts': attempts[:10],
    })


# ----------------------------------------------------
# STATIC FRONTEND SERVING (Fallback for Production)
# ----------------------------------------------------
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path.startswith('api/'):
        return jsonify({'error': f"API endpoint /{path} not found"}), 404
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        index_file = os.path.join(app.static_folder, 'index.html')
        if os.path.exists(index_file):
            return send_from_directory(app.static_folder, 'index.html')
        return "Backend API Server Running", 200


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
