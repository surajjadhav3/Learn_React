export interface WhatsAppFormData {
  name: string
  phone: string
  service: string
  date: string
  budget: number
}

export const buildWhatsAppMessage = (formData: WhatsAppFormData): string => {
  const message = `
Hello, I want a photography quote.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Preferred Date: ${formData.date}
Budget: ₹${formData.budget.toLocaleString('en-IN')}
  `.trim()

  return encodeURIComponent(message)
}

export const getWhatsAppUrl = (phoneNumber: string, message: string): string => {
  return `https://wa.me/${phoneNumber}?text=${message}`
}

