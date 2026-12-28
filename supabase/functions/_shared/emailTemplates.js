export const emailTypes = [
  'verification',
  'password_reset',
  'application_received',
  'status_change',
  'document_rejected',
  'appointment',
  'payment',
  'refund_decision',
  'inquiry_reply'
]

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character])
}

export function buildEmail(type, data = {}) {
  if (!emailTypes.includes(type)) throw new Error('Unsupported email type.')

  const titles = {
    verification: 'Verify your iBail account',
    password_reset: 'Reset your iBail password',
    application_received: 'Application received',
    status_change: 'Application status update',
    document_rejected: 'Document needs attention',
    appointment: 'Appointment update',
    payment: 'Payment update',
    refund_decision: 'Refund decision',
    inquiry_reply: 'Reply to your iBail inquiry'
  }

  const safeData = Object.fromEntries(
    Object.entries(data).map(([key, value]) => [key, escapeHtml(value)])
  )

  const bodyByType = {
    verification: 'Use the secure verification link provided by iBail to verify your account.',
    password_reset: 'Use the secure reset link provided by iBail to choose a new password.',
    application_received: `We received application/reference ${safeData.reference || 'N/A'}.`,
    status_change: `Application/reference ${safeData.reference || 'N/A'} status: ${safeData.status || 'Updated'}.`,
    document_rejected: `A document for application/reference ${safeData.reference || 'N/A'} needs attention: ${safeData.reason || 'Please review requirements.'}`,
    appointment: `Appointment: ${safeData.date || 'TBA'}, ${safeData.time || ''}. ${safeData.details || ''}`,
    payment: `Payment/reference ${safeData.reference || 'N/A'}: ${safeData.status || 'Updated'}.`,
    refund_decision: `Refund request ${safeData.reference || 'N/A'} decision: ${safeData.status || 'Updated'}. ${safeData.note || ''}`,
    inquiry_reply: safeData.reply || 'The iBail team replied to your inquiry.'
  }

  const subject = titles[type]
  const body = bodyByType[type]
  return {
    subject,
    html: `<main><h1>${escapeHtml(subject)}</h1><p>${body}</p><p>Betchay Insurance Services / iBail</p></main>`
  }
}
