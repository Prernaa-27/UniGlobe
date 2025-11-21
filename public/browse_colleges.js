function filterColleges() {
  // Collect checked values for countries and subject areas
  const selectedCountries = Array.from(document.querySelectorAll('.filter-section:nth-child(2) .filter-checkbox:checked')).map(cb => cb.value);
  const selectedSubjects = Array.from(document.querySelectorAll('.filter-section:nth-child(3) .filter-checkbox:checked')).map(cb => cb.value);

  document.querySelectorAll('.college-card').forEach(card => {
    const country = card.getAttribute('data-country') || '';
    const courses = card.getAttribute('data-course') || '';

    // Country must match ANY checked country or nothing checked
    const matchesCountry = selectedCountries.length === 0 || selectedCountries.some(val => country.includes(val));
    // Subject must match ANY checked subject or nothing checked
    const matchesSubject = selectedSubjects.length === 0 || selectedSubjects.some(val => courses.includes(val));

    // Show only if both category filters match
    card.style.display = (matchesCountry && matchesSubject) ? '' : 'none';
  });
}

// Listen for changes on all filter checkboxes
document.querySelectorAll('.filter-checkbox').forEach(cb => {
  cb.addEventListener('change', filterColleges);
});

// Run filter on page load
window.addEventListener('DOMContentLoaded', filterColleges);
