const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const chatMessages = document.getElementById('chat-messages');

// DreamStudio API Configuration
const dreamStudioApiKey = 'sk-sCFUyepcVYtgoxlYIBEtRlQH6pUktgGObTtJ9bj4hJ7uzcKV'; // Your DreamStudio API key
const dreamStudioApiEndpoint = 'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image'; // Example endpoint - *VERIFY IN DOCS*

// Function to add a message to the chat
function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', isUser ? 'user-message' : 'bot-message', 'fade-in');
    const messageContentDiv = document.createElement('div');
    messageContentDiv.classList.add('message-content');
    const messageText = document.createElement('p');
    messageText.textContent = text;
    const messageTime = document.createElement('span');
    messageTime.classList.add('message-time');
    messageTime.textContent = getCurrentTime();
    messageContentDiv.appendChild(messageText);
    messageContentDiv.appendChild(messageTime);
    messageDiv.appendChild(messageContentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Function to add an image to the chat
function addImageMessage(imageUrl, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', isUser ? 'user-message' : 'bot-message', 'fade-in');
    const messageContentDiv = document.createElement('div');
    messageContentDiv.classList.add('message-content');
    const imageElement = document.createElement('img');
    imageElement.src = imageUrl;
    imageElement.style.maxWidth = '100%';
    imageElement.style.borderRadius = '8px';
    const messageTime = document.createElement('span');
    messageTime.classList.add('message-time');
    messageTime.textContent = getCurrentTime();
    messageContentDiv.appendChild(imageElement);
    messageContentDiv.appendChild(messageTime);
    messageDiv.appendChild(messageContentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Function to get the current time
function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return hours + ':' + minutes + ' ' + ampm;
}

// Function to handle user input
async function handleUserInput() {
    const text = userInput.value.trim();
    if (text) {
        addMessage(text, true);
        userInput.value = '';
        sendButton.disabled = true;
        if (text.toLowerCase().startsWith('show me')) {
            const prompt = text.substring(7).trim();
            await generateAndDisplayDreamStudioImage(prompt);
        } else {
            const botReply = getBotReply(text);
            addMessage(botReply);
        }
        sendButton.disabled = false;
    }
}

// Function to generate image using DreamStudio API
async function generateAndDisplayDreamStudioImage(prompt) {
    try {
        addMessage("Generating image for: " + prompt + "...", false);
        
        const response = await fetch(dreamStudioApiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${dreamStudioApiKey}`,  // Fixed template literal syntax
            },
            body: JSON.stringify({
                text_prompts: [
                    { text: prompt }
                ],
                width: 1024,
                height: 1024,
                samples: 1,
                // Add other parameters as needed according to API documentation
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('DreamStudio API Error:', errorData);
            addMessage(`Sorry, I couldn't generate an image. Error: ${errorData.error || errorData.message || response.statusText}`, false);
            return;
        }

        const data = await response.json();

        if (data && data.artifacts && data.artifacts.length > 0) {
            const imageBase64 = data.artifacts[0].base64;
            const imageUrl = imageBase64 ? `data:image/png;base64,${imageBase64}` : data.artifacts[0].url;
            addImageMessage(imageUrl, false);
        } else {
            console.error('DreamStudio API: No image artifacts found in the response:', data);
            addMessage('Sorry, the image generation failed to return a valid result.', false);
        }

    } catch (error) {
        console.error('Fetch Error:', error);
        addMessage('There was a network error while generating the image.', false);
    }
}

// Basic bot responses
function getBotReply(userMessage) {
    const lowerCaseMessage = userMessage.toLowerCase();
    if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
        return 'Hello! How can I help you today?';
    } else if (lowerCaseMessage.includes('advice')) {
        return 'I can provide styling tips and outfit suggestions.';
    } else {
        return 'I can help with fashion advice and image generation. Try asking "Show me summer outfits."';
    }
}

// Event listeners
userInput.addEventListener('input', () => {
    sendButton.disabled = !userInput.value.trim();
});

sendButton.addEventListener('click', handleUserInput);

userInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleUserInput();
    }
});