'use client';

const InvoiceTemplate = ({ data }) => {
  const calculateTotal = () => {
    return data.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto bg-white">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">INVOICE</h1>
          <p className="text-gray-500 mt-1">#{data.invoiceNumber}</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-gray-800 mb-2">Your Company Name</div>
          <div className="text-gray-500">
            <p>123 Business Street</p>
            <p>City, State 12345</p>
            <p>contact@yourcompany.com</p>
          </div>
        </div>
      </div>

      {/* Client & Invoice Info */}
      <div className="flex justify-between mb-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Bill To:</h2>
          <div className="text-gray-600">
            <p className="font-medium">{data.customerName}</p>
            <p>{data.customerEmail}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="mb-2">
            <span className="font-semibold text-gray-700">Date Issued: </span>
            <span>{data.date}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Due Date: </span>
            <span>{data.dueDate || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full mb-8">
        <thead>
          <tr className="border-b-2 border-gray-300">
            <th className="text-left py-3 px-2">Description</th>
            <th className="text-right py-3 px-2">Quantity</th>
            <th className="text-right py-3 px-2">Price</th>
            <th className="text-right py-3 px-2">Total</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((item, index) => (
            <tr key={index} className="border-b border-gray-200">
              <td className="py-3 px-2">{item.description}</td>
              <td className="text-right py-3 px-2">{item.quantity}</td>
              <td className="text-right py-3 px-2">${item.price.toFixed(2)}</td>
              <td className="text-right py-3 px-2">${(item.quantity * item.price).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Summary */}
      <div className="flex justify-end mb-8">
        <div className="w-64">
          <div className="flex justify-between py-2">
            <span className="font-semibold text-gray-700">Subtotal:</span>
            <span>${calculateTotal().toFixed(2)}</span>
          </div>
          <div className="flex justify-between border-t-2 border-gray-300 py-2">
            <span className="font-bold text-gray-700">Total:</span>
            <span className="font-bold">${calculateTotal().toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {data.notes && (
        <div className="mt-8 border-t border-gray-200 pt-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Notes:</h3>
          <p className="text-gray-600">{data.notes}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 text-center text-gray-500 text-sm">
        <p>Thank you for your business!</p>
      </div>
    </div>
  );
};

export default InvoiceTemplate;