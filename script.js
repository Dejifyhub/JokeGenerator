  let currentJoke = '';
        let jokeCount = 0;

        async function getJoke() {
            const jokeText = document.getElementById('jokeText');
            const generateBtn = document.getElementById('generateBtn');
            
            // Disable button and show loading
            generateBtn.disabled = true;
            jokeText.textContent = 'Loading...';
            jokeText.classList.add('loading');
            
            try {
                const response = await fetch('https://api.chucknorris.io/jokes/random');
                const data = await response.json();
                
                currentJoke = data.value;
                jokeText.textContent = currentJoke;
                jokeText.classList.remove('loading');
                
                // Increment counter
                jokeCount++;
                document.getElementById('jokeCount').textContent = jokeCount;
                
            } catch (error) {
                jokeText.textContent = 'Oops! Even Chuck Norris has network issues sometimes. Try again!';
                jokeText.classList.remove('loading');
            } finally {
                generateBtn.disabled = false;
            }
        }

        function copyJoke() {
            if (!currentJoke) {
                return;
            }
            
            navigator.clipboard.writeText(currentJoke).then(() => {
                showNotification();
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        }

        function showNotification() {
            const notification = document.getElementById('notification');
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Load a joke on page load
        window.addEventListener('load', getJoke);