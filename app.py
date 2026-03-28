from flask import Flask, render_template, request, jsonify
from database.db import FirebaseDB
from utils.openai_handler import generate_brand
import os
from dotenv import load_dotenv
from uuid import uuid4
from flask_cors import CORS

load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize Firebase Database
db = FirebaseDB()

# Check Firebase connection on startup
if db.check_connection():
    print("✅ Firebase connected successfully")
else:
    print("⚠️ WARNING: Firebase not connected. Database features will not work.")

# ========================
# ROUTES
# ========================

@app.route('/')
def index():
    """Home page"""
    return render_template('index.html')


@app.route('/generator')
def generator():
    """Brand generator form page"""
    return render_template('generator.html')


@app.route('/projects')
def projects_gallery():
    """Projects gallery page"""
    return render_template('projects.html')


# ========================
# API ROUTES
# ========================

@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'Server is running',
        'firebase_connected': db.check_connection()
    })


@app.post('/api/generate')
def api_generate():
    """
    Generate brand using OpenAI and save to Firebase
    
    POST /api/generate
    {
        "brandIdea": "A fitness clothing brand for teens"
    }
    """
    try:
        data = request.json
        brand_idea = data.get('brandIdea', '').strip()

        if not brand_idea or len(brand_idea) < 3:
            return jsonify({'error': 'Brand idea must be at least 3 characters'}), 400

        print(f"🚀 Generating brand for: {brand_idea}")

        # Call OpenAI to generate brand
        brand_data = generate_brand(brand_idea)

        if not brand_data:
            return jsonify({'error': 'Failed to generate brand'}), 500

        # Create project object
        project_id = str(uuid4())
        project = {
            'id': project_id,
            'brandIdea': brand_idea,
            'taglines': brand_data.get('taglines', []),
            'description': brand_data.get('description', ''),
            'colors': brand_data.get('colors', []),
            'fonts': brand_data.get('fonts', []),
            'styleVibe': brand_data.get('styleVibe', ''),
            'logoIdeas': brand_data.get('logoIdeas', []),
            'instagramCaptions': brand_data.get('instagramCaptions', []),
            'adCopy': brand_data.get('adCopy', '')
        }

        # Save to Firebase when available. If not connected, still return generated
        # content so frontend/demo flow works without backend setup.
        saved = False
        if db.check_connection():
            saved = db.save_project(project)

        return jsonify({
            'success': True,
            'projectId': project_id,
            'saved': saved,
            'brand': brand_data,
            'warning': None if saved else 'Generated successfully, but not saved because Firebase is not configured.'
        }), 201

    except Exception as error:
        print(f"❌ Error in /api/generate: {error}")
        return jsonify({
            'error': 'Failed to generate brand',
            'details': str(error)
        }), 500


@app.route('/api/projects', methods=['GET'])
def api_get_projects():
    """
    Get all saved projects
    
    GET /api/projects
    """
    try:
        if not db.check_connection():
            return jsonify({
                'success': True,
                'count': 0,
                'projects': [],
                'warning': 'Firebase not configured. Showing empty project list.'
            }), 200

        projects = db.get_all_projects(limit=50)
        return jsonify({
            'success': True,
            'count': len(projects),
            'projects': projects
        }), 200

    except Exception as error:
        print(f"❌ Error in /api/projects: {error}")
        return jsonify({
            'error': 'Failed to retrieve projects',
            'details': str(error)
        }), 500


@app.route('/api/project/<project_id>', methods=['GET'])
def api_get_project(project_id):
    """
    Get a specific project by ID
    
    GET /api/project/<project_id>
    """
    try:
        project = db.get_project(project_id)

        if not project:
            return jsonify({'error': 'Project not found'}), 404

        return jsonify({
            'success': True,
            'project': project
        }), 200

    except Exception as error:
        print(f"❌ Error in /api/project: {error}")
        return jsonify({
            'error': 'Failed to retrieve project',
            'details': str(error)
        }), 500


@app.delete('/api/project/<project_id>')
def api_delete_project(project_id):
    """
    Delete a project by ID
    
    DELETE /api/project/<project_id>
    """
    try:
        success = db.delete_project(project_id)

        if not success:
            return jsonify({'error': 'Failed to delete project'}), 500

        return jsonify({
            'success': True,
            'message': f'Project {project_id} deleted successfully'
        }), 200

    except Exception as error:
        print(f"❌ Error in /api/delete: {error}")
        return jsonify({
            'error': 'Failed to delete project',
            'details': str(error)
        }), 500


# ========================
# ERROR HANDLERS
# ========================

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Route not found'}), 404


@app.errorhandler(500)
def server_error(error):
    return jsonify({'error': 'Internal server error'}), 500


# ========================
# RUN SERVER
# ========================

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_DEBUG', 'True') == 'True'
    
    print(f"\n{'='*50}")
    print("✨ AI Branding Engine - Starting Server...")
    print(f"{'='*50}")
    print(f"🌐 Server: http://localhost:{port}")
    print(f"📱 Generator: http://localhost:{port}/generator")
    print(f"📊 Projects: http://localhost:{port}/projects")
    print(f"{'='*50}\n")
    
    app.run(debug=debug, port=port, host='0.0.0.0')
