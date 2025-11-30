document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('notificationForm');
    const sendBtn = document.getElementById('sendBtn');
    const btnText = sendBtn.querySelector('.btn-text');
    const loader = sendBtn.querySelector('.loader');
    const statusMessage = document.getElementById('statusMessage');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Clear previous status
        hideStatus();
        setLoading(true);

        // Get form data
        const formData = new FormData(form);
        const token = formData.get('token');
        const title = formData.get('title');
        const body = formData.get('body');
        const dataString = formData.get('data');

        // Basic validation
        if (!token || !title || !body) {
            showStatus('Please fill in all required fields.', 'error');
            setLoading(false);
            return;
        }

        let data = {};
        if (dataString && dataString.trim() !== '') {
            try {
                data = JSON.parse(dataString);
            } catch (err) {
                showStatus('Invalid JSON in Data field.', 'error');
                setLoading(false);
                return;
            }
        }

        // Send request
        try {
            const response = await fetch('/api/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ token, title, body, data })
            });

            const result = await response.json();

            if (response.ok && result.success) {
                showStatus(`Success! Message ID: ${result.messageId}`, 'success');
                // Optional: Clear form on success?
                // form.reset();
            } else {
                showStatus(`Error: ${result.error || 'Unknown error occurred'}`, 'error');
            }
        } catch (error) {
            showStatus(`Network Error: ${error.message}`, 'error');
        } finally {
            setLoading(false);
        }
    });

    function setLoading(isLoading) {
        sendBtn.disabled = isLoading;
        if (isLoading) {
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
        } else {
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
        }
    }

    function showStatus(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = 'status-message'; // reset classes
        statusMessage.classList.add(type);
        statusMessage.classList.remove('hidden');
    }

    function hideStatus() {
        statusMessage.classList.add('hidden');
    }
});


