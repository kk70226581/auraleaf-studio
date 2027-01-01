import contact from '../../shared/contact.json'

export const { callNumber, businessNumber, email, instagram } = contact
export const callLink = 'tel:' + callNumber.replaceAll(' ', '')
export const whatsapp = 'https://wa.me/' + businessNumber.replace(/\D/g, '')
export const emailLink = 'mailto:' + email
