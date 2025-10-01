// Contact form handling

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm")
  const formMessage = document.getElementById("formMessage")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Get form values
      const formData = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        company: document.getElementById("company").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value,
      }

      // Validate form
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.subject || !formData.message) {
        showMessage("Please fill in all required fields.", "danger")
        return
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(formData.email)) {
        showMessage("Please enter a valid email address.", "danger")
        return
      }

      // Simulate form submission
      // In production, this would send data to a server
      console.log("Form submitted:", formData)

      // Show success message
      showMessage("Thank you for contacting us! We will get back to you within 24 hours.", "success")

      // Reset form
      contactForm.reset()
    })
  }

  function showMessage(message, type) {
    formMessage.textContent = message
    formMessage.className = `alert alert-${type}`
    formMessage.style.display = "block"

    // Hide message after 5 seconds
    setTimeout(() => {
      formMessage.style.display = "none"
    }, 5000)
  }
})
