const enquiryForm = document.getElementById('enquiry-form');
const enquiryButton = enquiryForm.querySelector('button[type="submit"]');
const enquiryStatus = document.getElementById('enquiry-status');
const deliveryError = 'We couldn’t send your enquiry. Please try again or email admin@khulanode.com.';

enquiryForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (enquiryButton.disabled) return;

  enquiryButton.disabled = true;
  enquiryStatus.textContent = 'Sending your enquiry…';
  try {
    const response = await fetch(enquiryForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(enquiryForm))),
    });
    if (response.status === 429) {
      enquiryStatus.textContent = 'Please wait a moment before trying again.';
      return;
    }

    const result = await response.json();
    if (response.ok && result.ok) {
      enquiryForm.reset();
    }
    enquiryStatus.textContent = result.message || deliveryError;
  } catch {
    enquiryStatus.textContent = deliveryError;
  } finally {
    enquiryButton.disabled = false;
  }
});

enquiryButton.disabled = false;
