export const INVOICE_STATUS = {
  DRAFT: 'draft',
  PENDING: 'pending',
  PAID: 'paid'
};

export const DEFAULT_INVOICE = {
  invoiceNumber: '',
  date: '',
  dueDate: '',
  customerName: '',
  customerEmail: '',
  items: [{ description: '', quantity: 1, price: 0 }],
  notes: '',
  status: INVOICE_STATUS.DRAFT
};