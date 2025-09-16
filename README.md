School Library Chat Interface

Description

This project is a simple chat interface designed for students in grades 1-12 to query a Large Language Model (LLM) about books in a school library. The application allows users to ask basic questions related to books, such as availability, genres, or recommendations. The chat history is stored in a SQLite database, enabling users to view their previous conversations whenever they open the chat window. The LLM is tailored to provide responses suitable for school students, ensuring age-appropriate and relevant answers.

Features





Chat Interface: A user-friendly interface for students to interact with the LLM and ask book-related queries.



Chat History: Stores all conversations in a SQLite database and displays them when the chat window is opened.



LLM Context: Responses are generated with a context suitable for students in grades 1-12, ensuring simplicity and relevance.



Backend: Built with Python Flask for handling API requests and managing the chat functionality.



Database: Utilizes SQLite3 for lightweight and efficient storage of chat history, configured in database.py.

Tech Stack





Backend: Python Flask (app.py)



Database: SQLite3 (database.py)



Frontend: Simple chat interface (HTML/CSS/JavaScript, assumed to be part of the project)



LLM: Integrated to handle book-related queries with a focus on school library context

##Installation
Clone the Repository:




```bash

git clone https://github.com/ShettyGaurav/llm-chat-interface.git
cd llm-chat-interface
```

Install Dependencies:
```bash

pip install -r requirements.txt
```
Run the Application:
```bash
python app.py
```




The Flask server will start, typically at http://localhost:5000.





Start asking book-related questions, such as "What books are available for 5th graders?" or "Can you recommend a mystery book?"



The chat history will be saved automatically and displayed when you reopen the chat window.



The LLM will respond with answers tailored for students in grades 1-12.

## Project Structure
``` bash
school-library-chat/
├── app.py              # Flask backend server handling API requests
├── database.py         # SQLite3 database configuration and setup
├── static/             # Static files (CSS, JavaScript for the chat interface)
├── templates/          # HTML templates for the frontend
├── requirements.txt    # Python dependencies
```
