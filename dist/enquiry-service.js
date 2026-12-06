const requestedService = new URLSearchParams(window.location.search).get('service');
const serviceSelect = document.getElementById('enquiry-service');

if (requestedService && Array.from(serviceSelect.options).some((option) => option.value === requestedService && !option.disabled)) {
  serviceSelect.value = requestedService;
}
