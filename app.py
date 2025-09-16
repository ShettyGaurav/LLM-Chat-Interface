import os
import uuid
from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
from database import init_database, save_chat, get_chat_history
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-here')

GEMINI_API_KEY = os.getenv('GEMINI_API_KEY',)
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable not set")

genai.configure(api_key=GEMINI_API_KEY)

generation_config = {
    "temperature": 0.7,
    "top_p": 0.95,
    "top_k": 64,
    "max_output_tokens": 8192,
}

# Create model instance
model = genai.GenerativeModel(
    model_name="gemini-2.0-flash",
    generation_config=generation_config,
    system_instruction="""You are a helpful assistant for school library queries.
    You are speaking to students in grades 1-12. Your responses should be:
    - Simple and clear language appropriate for school-aged children
    - Friendly and encouraging tone
    - Limited to information about books in a school library context
    - Avoid complex terminology; explain concepts simply
    - If asked about books not in the library, suggest similar books they might enjoy
    - Never provide personal opinions about books, only factual information
    - Always be positive and supportive of reading
    - For younger students (grades 1-5), use shorter sentences and more examples
    - For older students (grades 6-12), you can use slightly more sophisticated language but still keep it accessible
    
    The library contains fiction, non-fiction, biographies, science books, history books, poetry, and educational materials.
    If you don't know about a specific book, say you're not sure but can help find similar books."""
)

@app.route('/')
def index():
    # Generate a unique user ID for each visitor (could be expanded with authentication later)
    user_id = request.cookies.get('user_id')
    if not user_id:
        user_id = str(uuid.uuid4())
    
    return render_template('index.html', user_id=user_id)

@app.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        user_message = data.get('message', '')
        user_id = data.get('user_id', 'anonymous')
        
        if not user_message.strip():
            return jsonify({'error': 'Empty message'}), 400
        
        response = model.generate_content(user_message)
        ai_response = response.text
        
        save_chat(user_id, user_message, ai_response)
        
        return jsonify({'response': ai_response})
        
    except Exception as e:
        print(f"Error generating response: {e}")
        return jsonify({'error': 'Sorry, I encountered an error processing your request.'}), 500

@app.route('/history', methods=['GET'])
def get_history():
    user_id = request.args.get('user_id', 'anonymous')
    history = get_chat_history(user_id)
    return jsonify({'history': history})

if __name__ == '__main__':
    # Initialize database
    init_database()
    app.run(debug=True, host='0.0.0.0', port=5000)