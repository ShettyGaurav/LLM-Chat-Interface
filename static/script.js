document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const chatHistory = document.getElementById('chat-history');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const toggleHistoryBtn = document.getElementById('toggle-history');
    const historyList = document.getElementById('history-list');
    
    // User ID (stored in localStorage)
    let userId = localStorage.getItem('libraryUserId') || generateUserId();
    localStorage.setItem('libraryUserId', userId);
    
    // Function to generate a random user ID
    function generateUserId() {
        return 'user_' + Math.random().toString(36).substr(2, 9);
    }
    
    // Function to add a message to the chat
    function addMessage(text, isUser) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        messageDiv.textContent = text;
        chatHistory.appendChild(messageDiv);
        
        // Scroll to bottom
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }
    
    // Function to show chat history
    function showHistory() {
        fetch(`/history?user_id=${encodeURIComponent(userId)}`)
            .then(response => response.json())
            .then(data => {
                historyList.innerHTML = '';
                
                if (data.history.length === 0) {
                    historyList.innerHTML = '<p>No chat history yet. Ask your first question!</p>';
                } else {
                    data.history.forEach(item => {
                        const itemDiv = document.createElement('div');
                        itemDiv.className = 'history-item';
                        itemDiv.innerHTML = `<strong>${formatTime(item.timestamp)}</strong><br>${item.question}`;
                        
                        // Add click event to restore this conversation
                        itemDiv.addEventListener('click', () => {
                            // Clear current chat
                            chatHistory.innerHTML = '';
                            
                            // Display the selected conversation
                            addMessage(item.question, true);
                            addMessage(item.answer, false);
                            
                            // Close history panel
                            historyList.style.display = 'none';
                            toggleHistoryBtn.textContent = 'View Chat History';
                        });
                        
                        historyList.appendChild(itemDiv);
                    });
                }
                
                // Toggle visibility
                if (historyList.style.display === 'block') {
                    historyList.style.display = 'none';
                    toggleHistoryBtn.textContent = 'View Chat History';
                } else {
                    historyList.style.display = 'block';
                    toggleHistoryBtn.textContent = 'Hide History';
                }
            })
            .catch(error => {
                console.error('Error fetching history:', error);
                historyList.innerHTML = '<p>Error loading history.</p>';
            });
    }
    
    // Format timestamp to readable format
    function formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    
    // Send message function
    function sendMessage() {
        const message = userInput.value.trim();
        if (message === '') return;
        
        // Add user message to chat
        addMessage(message, true);
        
        // Clear input
        userInput.value = '';
        
        // Show typing indicator
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'message ai-message';
        typingIndicator.textContent = 'Thinking...';
        chatHistory.appendChild(typingIndicator);
        chatHistory.scrollTop = chatHistory.scrollHeight;
        
        // Send to server
        fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: message,
                user_id: userId
            })
        })
        .then(response => response.json())
        .then(data => {
            // Remove typing indicator
            chatHistory.removeChild(typingIndicator);
            
            if (data.error) {
                addMessage(`Sorry, I encountered an error: ${data.error}`, false);
            } else {
                addMessage(data.response, false);
            }
        })
        .catch(error => {
            // Remove typing indicator
            chatHistory.removeChild(typingIndicator);
            addMessage('Sorry, I couldn\'t process your request. Please try again.', false);
            console.error('Error:', error);
        });
    }
    
    // Event listeners
    sendBtn.addEventListener('click', sendMessage);
    
    userInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
    
    toggleHistoryBtn.addEventListener('click', showHistory);
    
    // Load welcome message on page load
    window.addEventListener('load', () => {
        // Add welcome message
        addMessage('Hello! I\'m your School Library Book Assistant. I can help you find books, learn about authors, or recommend something to read. What would you like to know?', false);
    });
});