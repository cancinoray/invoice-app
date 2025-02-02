'use client';

import ReactDOM from 'react-dom/client';
import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Download, Save } from 'lucide-react';
import InvoiceTemplate from './InvoiceTemplate';

const InvoiceCreator = () => {
  const [invoiceData, setInvoiceData] = useState({
    invoiceNumber: '',
    date: '',
    dueDate: '',
    customerName: '',
    customerEmail: '',
    items: [{ description: '', quantity: 1, price: 0 }],
    notes: ''
  });

  const [previewMode, setPreviewMode] = useState(false);
  const [savedInvoices, setSavedInvoices] = useState([]);
  
  // Load saved invoices on component mount
  useEffect(() => {
    const saved = localStorage.getItem('savedInvoices');
    if (saved) {
      setSavedInvoices(JSON.parse(saved));
    }
  }, []);

  const addItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { description: '', quantity: 1, price: 0 }]
    });
  };

  const removeItem = (index) => {
    const newItems = invoiceData.items.filter((_, i) => i !== index);
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...invoiceData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const calculateTotal = () => {
    return invoiceData.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInvoiceData({ ...invoiceData, [name]: value });
  };

  const saveInvoice = () => {
    const newInvoice = {
      ...invoiceData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    
    const updatedInvoices = [...savedInvoices, newInvoice];
    setSavedInvoices(updatedInvoices);
    localStorage.setItem('savedInvoices', JSON.stringify(updatedInvoices));
    
    alert('Invoice saved successfully!');
  };

  // const downloadPDF = async () => {
  //   // Dynamically import html2pdf only when needed
  //   const html2pdf = (await import('html2pdf.js')).default;
    
  //   const invoice = document.getElementById('invoice-content');
  //   const opt = {
  //     margin: 1,
  //     filename: `invoice-${invoiceData.invoiceNumber || Date.now()}.pdf`,
  //     image: { type: 'jpeg', quality: 0.98 },
  //     html2canvas: { scale: 2 },
  //     jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  //   };
    
  //   // Force preview mode for PDF generation
  //   setPreviewMode(true);
  //   setTimeout(async () => {
  //     try {
  //       await html2pdf().set(opt).from(invoice).save();
  //     } catch (error) {
  //       console.error('Error generating PDF:', error);
  //       alert('Error generating PDF. Please try again.');
  //     }
  //     setPreviewMode(false);
  //   }, 100);
  // };

  const downloadPDF = async () => {
    // Dynamically import html2pdf only when needed
    const html2pdf = (await import('html2pdf.js')).default;
    
    // Create a new div for the PDF content
    const element = document.createElement('div');
    element.style.width = '100%';
    
    // Render the template into the temporary div
    const root = ReactDOM.createRoot(element);
    root.render(<InvoiceTemplate data={invoiceData} />);
    
    // Wait for the content to be rendered
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const opt = {
      margin: [0.5, 0.5],
      filename: `invoice-${invoiceData.invoiceNumber || Date.now()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true
      },
      jsPDF: { 
        unit: 'in', 
        format: 'letter', 
        orientation: 'portrait'
      }
    };
    
    try {
      await html2pdf().set(opt).from(element).save();
      root.unmount(); // Clean up the temporary root
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Invoice Creator</h1>
        <button
          onClick={() => setPreviewMode(!previewMode)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          {previewMode ? 'Edit' : 'Preview'}
        </button>
      </div>

      <div id="invoice-content" className={`space-y-6 ${previewMode ? 'bg-white p-8 border rounded-lg' : ''}`}>
        {/* Basic Info */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Invoice Number</label>
            <input
              type="text"
              name="invoiceNumber"
              value={invoiceData.invoiceNumber}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              disabled={previewMode}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={invoiceData.date}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              disabled={previewMode}
            />
          </div>
        </div>

        {/* Customer Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Customer Name</label>
            <input
              type="text"
              name="customerName"
              value={invoiceData.customerName}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              disabled={previewMode}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Customer Email</label>
            <input
              type="email"
              name="customerEmail"
              value={invoiceData.customerEmail}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              disabled={previewMode}
            />
          </div>
        </div>

        {/* Items */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Items</h2>
          {invoiceData.items.map((item, index) => (
            <div key={index} className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium mb-1">Description</label>
                <input
                  type="text"
                  value={item.description}
                  onChange={(e) => updateItem(index, 'description', e.target.value)}
                  className="w-full p-2 border rounded"
                  disabled={previewMode}
                />
              </div>
              <div className="w-24">
                <label className="block text-sm font-medium mb-1">Quantity</label>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value))}
                  className="w-full p-2 border rounded"
                  disabled={previewMode}
                />
              </div>
              <div className="w-32">
                <label className="block text-sm font-medium mb-1">Price</label>
                <input
                  type="number"
                  value={item.price}
                  onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value))}
                  className="w-full p-2 border rounded"
                  disabled={previewMode}
                />
              </div>
              {!previewMode && (
                <button
                  onClick={() => removeItem(index)}
                  className="p-2 text-red-600 hover:text-red-800"
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>
          ))}
          {!previewMode && (
            <button
              onClick={addItem}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <Plus size={20} />
              Add Item
            </button>
          )}
        </div>

        {/* Total */}
        <div className="flex justify-end">
          <div className="w-48">
            <div className="flex justify-between font-semibold">
              <span>Total:</span>
              <span>${calculateTotal().toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium mb-1">Notes</label>
          <textarea
            name="notes"
            value={invoiceData.notes}
            onChange={handleInputChange}
            className="w-full p-2 border rounded"
            rows={3}
            disabled={previewMode}
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <button 
            onClick={saveInvoice}
            className="px-4 py-2 flex items-center gap-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            <Save size={20} />
            Save
          </button>
          <button 
            onClick={downloadPDF}
            className="px-4 py-2 flex items-center gap-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            <Download size={20} />
            Download PDF
          </button>
        </div>
      </div>

      {/* Saved Invoices */}
      {savedInvoices.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Saved Invoices</h2>
          <div className="space-y-2">
            {savedInvoices.map((invoice) => (
              <div 
                key={invoice.id}
                className="flex justify-between items-center p-4 bg-white rounded-lg border"
              >
                <div>
                  <p className="font-medium">Invoice #{invoice.invoiceNumber || invoice.id}</p>
                  <p className="text-sm text-gray-600">
                    {invoice.customerName} - {new Date(invoice.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setInvoiceData(invoice)}
                    className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
                  >
                    Load
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceCreator;