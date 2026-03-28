import firebase_admin
from firebase_admin import credentials, firestore
from datetime import datetime
import os

# Initialize Firebase
try:
    # Check if serviceAccountKey.json exists
    if os.path.exists('serviceAccountKey.json'):
        cred = credentials.Certificate('serviceAccountKey.json')
        firebase_admin.initialize_app(cred)
        db = firestore.client()
    else:
        print("WARNING: serviceAccountKey.json not found. Firebase functions will fail.")
        db = None
except Exception as e:
    print(f"Firebase initialization error: {e}")
    db = None


class FirebaseDB:
    """Firebase Firestore database operations"""
    
    def __init__(self):
        self.db = db
        self.collection = 'projects'
    
    def save_project(self, project):
        """Save a new branding project to Firestore"""
        if not self.db:
            raise Exception("Firebase not initialized")
        
        try:
            self.db.collection(self.collection).document(project['id']).set({
                'brandIdea': project.get('brandIdea', ''),
                'taglines': project.get('taglines', []),
                'description': project.get('description', ''),
                'colors': project.get('colors', []),
                'fonts': project.get('fonts', []),
                'styleVibe': project.get('styleVibe', ''),
                'logoIdeas': project.get('logoIdeas', []),
                'instagramCaptions': project.get('instagramCaptions', []),
                'adCopy': project.get('adCopy', ''),
                'createdAt': firestore.SERVER_TIMESTAMP
            })
            print(f'✅ Project saved: {project["id"]}')
            return True
        except Exception as e:
            print(f'❌ Error saving project: {e}')
            return False
    
    def get_project(self, project_id):
        """Retrieve a single project from Firestore"""
        if not self.db:
            raise Exception("Firebase not initialized")
        
        try:
            doc = self.db.collection(self.collection).document(project_id).get()
            if doc.exists:
                data = doc.to_dict()
                data['id'] = project_id
                return data
            return None
        except Exception as e:
            print(f'❌ Error retrieving project: {e}')
            return None
    
    def get_all_projects(self, limit=50):
        """Get all projects from Firestore, ordered by creation date"""
        if not self.db:
            raise Exception("Firebase not initialized")
        
        try:
            docs = self.db.collection(self.collection)\
                .order_by('createdAt', direction=firestore.Query.DESCENDING)\
                .limit(limit)\
                .stream()
            
            projects = []
            for doc in docs:
                data = doc.to_dict()
                data['id'] = doc.id
                projects.append(data)
            
            print(f'✅ Retrieved {len(projects)} projects')
            return projects
        except Exception as e:
            print(f'❌ Error retrieving projects: {e}')
            return []
    
    def delete_project(self, project_id):
        """Delete a project from Firestore"""
        if not self.db:
            raise Exception("Firebase not initialized")
        
        try:
            self.db.collection(self.collection).document(project_id).delete()
            print(f'✅ Project deleted: {project_id}')
            return True
        except Exception as e:
            print(f'❌ Error deleting project: {e}')
            return False
    
    def check_connection(self):
        """Check if Firebase is properly connected"""
        return self.db is not None
