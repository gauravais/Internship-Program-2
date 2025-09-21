// <!-- JavaScript for Interactivity -->
        // Basic JavaScript function for button interaction
        function showWelcomeMessage() {
            // Array of encouraging messages
            const messages = [
                "🎉 Congratulations! You've successfully implemented JavaScript!",
                "✨ Great job learning web development fundamentals!",
                "🚀 You're on your way to becoming a web developer!",
                "💡 HTML + CSS + JavaScript = Amazing websites!",
                "🎯 Task 1 concepts mastered!"
            ];
            
            // Select random message
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            
            // Display alert
            alert(randomMessage);
            
            // Optional: Change button text after click
            document.getElementById('alertButton').textContent = '🎉 Clicked! Try Again!';
            
            // Reset button text after 2 seconds
            setTimeout(() => {
                document.getElementById('alertButton').textContent = '🎉 Click Me for a Surprise!';
            }, 2000);
        }

        // Additional JavaScript: Welcome message when page loads
        window.addEventListener('load', function() {
            console.log('🎉 Welcome to your first web development project!');
            console.log('💻 This page demonstrates HTML, CSS, and JavaScript basics.');
        });

        // Smooth scrolling for anchor links (bonus feature)
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                console.log('📍 Smooth scrolling activated!');
            });
        });