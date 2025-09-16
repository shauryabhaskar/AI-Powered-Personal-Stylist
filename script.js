// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Scroll animations
    const animateElements = document.querySelectorAll('[data-aos]');
    
    const checkIfInView = () => {
        animateElements.forEach(element => {
            const elementPosition = element.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (elementPosition.top < windowHeight * 0.8) {
                element.classList.add('fade-in');
            }
        });
    };
    
    window.addEventListener('scroll', checkIfInView);
    window.addEventListener('load', checkIfInView);
    
    // Outfit Picker Functionality
    const occasionButtons = document.querySelectorAll('.occasion-btn');
    
    if (occasionButtons.length > 0) {
        occasionButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                occasionButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                // Get the occasion type
                const occasion = button.getAttribute('data-occasion');
                
                // Hide all outfit groups
                const outfitGroups = document.querySelectorAll('.outfit-group');
                outfitGroups.forEach(group => group.classList.remove('active'));
                
                // Show the selected outfit group
                const selectedGroup = document.getElementById(`${occasion}-outfits`);
                if (selectedGroup) {
                    selectedGroup.classList.add('active');
                    
                    // Add fade-in animation to outfit cards
                    const outfitCards = selectedGroup.querySelectorAll('.outfit-card');
                    outfitCards.forEach((card, index) => {
                        card.classList.remove('fade-in');
                        setTimeout(() => {
                            card.classList.add('fade-in');
                        }, index * 100);
                    });
                }
            });
        });
    }
    
    // Trending Categories Filter
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    if (categoryButtons.length > 0) {
        categoryButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                button.classList.add('active');
                
                // Get the category
                const category = button.getAttribute('data-category');
                
                // Filter trend cards
                const trendCards = document.querySelectorAll('.trend-card');
                
                trendCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
    
    // Auto-scrolling slider
    const slider = document.getElementById('trending-slider');
    
    if (slider) {
        let isScrolling = false;
        let scrollInterval;
        
        const startAutoScroll = () => {
            if (!isScrolling) {
                isScrolling = true;
                scrollInterval = setInterval(() => {
                    slider.scrollLeft += 1;
                    
                    // Reset scroll position when reaching the end
                    if (slider.scrollLeft >= (slider.scrollWidth - slider.clientWidth)) {
                        slider.scrollLeft = 0;
                    }
                }, 20);
            }
        };
        
        const stopAutoScroll = () => {
            if (isScrolling) {
                isScrolling = false;
                clearInterval(scrollInterval);
            }
        };
        
        // Start auto-scrolling
        startAutoScroll();
        
        // Pause auto-scrolling when hovering over the slider
        slider.addEventListener('mouseenter', stopAutoScroll);
        slider.addEventListener('mouseleave', startAutoScroll);
        
        // Manual slider navigation
        const prevArrow = document.querySelector('.prev-arrow');
        const nextArrow = document.querySelector('.next-arrow');
        
        if (prevArrow && nextArrow) {
            prevArrow.addEventListener('click', () => {
                stopAutoScroll();
                slider.scrollLeft -= 320; // Width of slide + gap
            });
            
            nextArrow.addEventListener('click', () => {
                stopAutoScroll();
                slider.scrollLeft += 320; // Width of slide + gap
            });
        }
    }
    
    // Load More Outfits Functionality
    const loadMoreBtn = document.getElementById('load-more-btn');
    
    if (loadMoreBtn) {
        // Additional outfits data
        const additionalOutfits = [
            {
                category: 'casual',
                image: 'https://via.placeholder.com/400x500?text=Casual+4',
                title: 'Summer Vibes',
                tags: ['Summer', 'Casual', 'Trendy']
            },
            {
                category: 'formal',
                image: 'https://via.placeholder.com/400x500?text=Formal+4',
                title: 'Business Meeting',
                tags: ['Formal', 'Professional', 'Elegant']
            },
            {
                category: 'seasonal',
                image: 'https://via.placeholder.com/400x500?text=Seasonal+4',
                title: 'Summer Essentials',
                tags: ['Summer', 'Light', 'Breathable']
            },
            {
                category: 'accessories',
                image: 'https://via.placeholder.com/400x500?text=Accessories+4',
                title: 'Luxury Scarves',
                tags: ['Accessories', 'Luxury', 'Versatile']
            },
            {
                category: 'casual',
                image: 'https://via.placeholder.com/400x500?text=Casual+5',
                title: 'Street Style',
                tags: ['Urban', 'Casual', 'Edgy']
            },
            {
                category: 'formal',
                image: 'https://via.placeholder.com/400x500?text=Formal+5',
                title: 'Cocktail Attire',
                tags: ['Formal', 'Evening', 'Stylish']
            }
        ];
        
        let outfitsLoaded = false;
        
        loadMoreBtn.addEventListener('click', () => {
            if (!outfitsLoaded) {
                const trendingGrid = document.getElementById('trending-grid');
                
                // Create and append new outfit cards
                additionalOutfits.forEach(outfit => {
                    const outfitCard = document.createElement('div');
                    outfitCard.className = 'trend-card fade-in';
                    outfitCard.setAttribute('data-category', outfit.category);
                    
                    // Apply current filter
                    const activeCategory = document.querySelector('.category-btn.active').getAttribute('data-category');
                    if (activeCategory !== 'all' && outfit.category !== activeCategory) {
                        outfitCard.style.display = 'none';
                    }
                    
                    outfitCard.innerHTML = `
                        <div class="trend-image">
                            <img src="${outfit.image}" alt="${outfit.title}">
                            <div class="trend-overlay">
                                <h3>${outfit.title}</h3>
                                <div class="trend-tags">
                                    ${outfit.tags.map(tag => `<span>${tag}</span>`).join('')}
                                </div>
                            </div>
                        </div>
                        <div class="trend-info">
                            <h3>${outfit.title}</h3>
                            <div class="trend-tags">
                                ${outfit.tags.map(tag => `<span>${tag}</span>`).join('')}
                            </div>
                            <button class="btn secondary-btn">View Details</button>
                        </div>
                    `;
                    
                    trendingGrid.appendChild(outfitCard);
                });
                
                outfitsLoaded = true;
                loadMoreBtn.textContent = 'All Outfits Loaded';
                loadMoreBtn.disabled = true;
                loadMoreBtn.classList.add('disabled');
            }
        });
    }
    
    // Chatbot Functionality
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    
    if (chatMessages && userInput && sendButton) {
        // Enable/disable send button based on input
        userInput.addEventListener('input', () => {
            sendButton.disabled = userInput.value.trim() === '';
        });
        
        // Auto-resize textarea
        userInput.addEventListener('input', () => {
            userInput.style.height = 'auto';
            userInput.style.height = (userInput.scrollHeight) + 'px';
        });
        
        // Send message on Enter key (without Shift)
        userInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                if (!sendButton.disabled) {
                    sendMessage();
                }
            }
        });
        
        // Send message on button click
        sendButton.addEventListener('click', sendMessage);
        
        function sendMessage() {
            const message = userInput.value.trim();
            if (message === '') return;
            
            // Add user message to chat
            addMessage(message, 'user');
            
            // Clear input
            userInput.value = '';
            userInput.style.height = 'auto';
            sendButton.disabled = true;
            
            // Simulate AI response after a short delay
            setTimeout(() => {
                const botResponse = generateBotResponse(message);
                addMessage(botResponse, 'bot');
            }, 1000);
        }
        
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('message', `${sender}-message`, 'fade-in');
            
            const now = new Date();
            const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            messageDiv.innerHTML = `
                <div class="message-content">
                    <p>${text}</p>
                    <span class="message-time">${timeString}</span>
                </div>
            `;
            
            chatMessages.appendChild(messageDiv);
            
            // Scroll to bottom
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function generateBotResponse(userMessage) {
            // Simple AI responses based on keywords in the user's message
            const responses = [
                {
                    keywords: ['party', 'club', 'night out'],
                    response: "For a party or night out, I'd recommend a statement piece like a sequined top paired with dark jeans or a sleek skirt. Add some bold accessories and comfortable heels that you can dance in all night!"
                },
                {
                    keywords: ['wedding', 'formal', 'ceremony'],
                    response: "For a wedding, consider the venue and time of day. For daytime ceremonies, a colorful midi dress with subtle jewelry works well. For evening weddings, opt for a more formal outfit like a floor-length dress or an elegant jumpsuit."
                },
                {
                    keywords: ['office', 'work', 'professional', 'business'],
                    response: "For office wear, I suggest building a capsule wardrobe with versatile pieces. Try tailored pants or skirts paired with blouses in neutral colors. Add a blazer for important meetings, and accessorize with minimal jewelry for a polished look."
                },
                {
                    keywords: ['gym', 'workout', 'exercise', 'yoga'],
                    response: "For the gym, functionality is key! Choose moisture-wicking fabrics that keep you dry during intense workouts. For yoga, opt for stretchy, comfortable pieces that allow full range of motion. Don't forget supportive footwear for your specific activity."
                },
                {
                    keywords: ['casual', 'everyday', 'weekend'],
                    response: "For casual everyday wear, comfort and style can go hand in hand. Try premium denim with a well-fitted t-shirt or sweater, layered with a light jacket. Finish with clean sneakers or ankle boots for an effortlessly put-together look."
                },
                {
                    keywords: ['summer', 'hot', 'beach'],
                    response: "For summer, lightweight fabrics like linen and cotton are your best friends. Flowy dresses, shorts paired with breathable tops, and sandals make for perfect hot-weather outfits. Don't forget a stylish hat for sun protection!"
                },
                {
                    keywords: ['winter', 'cold', 'snow'],
                    response: "For winter, layering is essential. Start with a thermal base, add a sweater or fleece, and top with a quality coat. Accessorize with a scarf, gloves, and a beanie. Waterproof boots will keep you stylish and practical in snowy conditions."
                },
                {
                    keywords: ['date', 'romantic', 'dinner'],
                    response: "For a date night, aim for something that makes you feel confident and comfortable. A nice dress or well-fitted pants with a stylish top works well. Add a touch of personality with your favorite accessories, and choose shoes you can comfortably wear for the entire evening."
                },
                {
                    keywords: ['interview', 'job', 'meeting'],
                    response: "For a job interview, it's important to look polished and professional. A well-tailored suit in navy or charcoal is always a safe choice. For more casual industries, dress one level above the company's everyday dress code. Keep accessories minimal and professional."
                }
            ];
            
            // Default response if no keywords match
            let botResponse = "Based on your style preferences, I'd recommend a balanced outfit with well-fitted pieces that complement your body type. Focus on quality basics that can be mixed and matched, and add personality with accessories that reflect your unique style.";
            
            // Check for keyword matches
            for (const item of responses) {
                for (const keyword of item.keywords) {
                    if (userMessage.toLowerCase().includes(keyword)) {
                        botResponse = item.response;
                        return botResponse;
                    }
                }
            }
            
            return botResponse;
        }
    }
});