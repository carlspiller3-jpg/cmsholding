import React, { useState, useEffect } from 'react';
import { ArrowLeft, Printer, Plus, Trash2, Save, RotateCcw, FileText, Check, DollarSign } from 'lucide-react';

const DEFAULT_SELLER = {
  companyName: 'CMS Holdings Partnership Limited',
  addressLine1: '189 Greenwood, Walters Ash',
  addressLine2: 'High Wycombe, Buckinghamshire, HP14 4XF',
  email: 'finance@cms-holdings.com',
  phone: '07432869297',
  vatNumber: 'Pending'
};

const DEFAULT_CLIENT = {
  name: 'Jason Halls',
  company: 'Physical Company Ltd',
  addressLine1: 'The Works, Stokenchurch',
  addressLine2: 'High Wycombe, HP14 3RR',
  email: 'jason@physicalcompany.co.uk'
};

const DEFAULT_ITEMS = [
  { id: 1, description: 'Work 22-26 June 2026', quantity: 38, rate: 12500 }
];

const DEFAULT_BANK_DETAILS = {
  bankName: 'Barclays Bank PLC',
  accountName: 'CMS Holdings Partnership Limited',
  accountNumber: '57413425',
  sortCode: '23-05-80'
};

// Helper component for borderless editable inputs
const EditableInput = ({ value, onChange, className = '', placeholder = '', type = 'text', ...props }) => (
  <input
    type={type}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
    className={`bg-transparent hover:bg-black/5 focus:bg-cms-platinum/10 border-b border-transparent focus:border-cms-platinum focus:outline-none py-0.5 px-1 rounded transition-colors duration-200 w-full ${className} print:border-none print:hover:bg-transparent print:p-0`}
    {...props}
  />
);

const EditableTextArea = ({ value, onChange, className = '', placeholder = '', rows = 2 }) => (
  <textarea
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
    rows={rows}
    className={`bg-transparent hover:bg-black/5 focus:bg-cms-platinum/10 border-b border-transparent focus:border-cms-platinum focus:outline-none py-0.5 px-1 rounded transition-colors duration-200 w-full resize-none ${className} print:border-none print:hover:bg-transparent print:p-0`}
  />
);

const InvoiceTemplate = ({ onBack }) => {
  // --- States ---
  const [seller, setSeller] = useState(DEFAULT_SELLER);
  const [client, setClient] = useState(DEFAULT_CLIENT);
  const [invoiceNo, setInvoiceNo] = useState('CMS-2026-2');
  const [issueDate, setIssueDate] = useState('2026-06-26');
  const [dueDate, setDueDate] = useState('2026-07-03');
  const [poNumber, setPoNumber] = useState('CMS0002');
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [bankDetails, setBankDetails] = useState(DEFAULT_BANK_DETAILS);
  const [taxRate, setTaxRate] = useState(20); // Default to 20% standard VAT
  const [currencySymbol, setCurrencySymbol] = useState('£');
  const [actionMessage, setActionMessage] = useState('');

  // --- Auto-fade Action Message ---
  useEffect(() => {
    if (actionMessage) {
      const timer = setTimeout(() => setActionMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [actionMessage]);

  // --- Calculations ---
  const subtotal = items.reduce((acc, item) => acc + (parseFloat(item.quantity) * parseFloat(item.rate) || 0), 0);
  const taxAmount = subtotal * (taxRate / 100);
  const total = subtotal + taxAmount;

  // --- Handlers ---
  const handleItemChange = (id, field, value) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  const addItem = () => {
    const nextId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
    setItems([...items, { id: nextId, description: '', quantity: 1, rate: 0 }]);
  };

  const removeItem = (id) => {
    if (items.length <= 1) {
      setActionMessage('Invoice must have at least one line item.');
      return;
    }
    setItems(items.filter(item => item.id !== id));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSaveDraft = () => {
    const draft = {
      seller,
      client,
      invoiceNo,
      issueDate,
      dueDate,
      poNumber,
      items,
      bankDetails,
      taxRate,
      currencySymbol
    };
    localStorage.setItem('cms_invoice_draft', JSON.stringify(draft));
    setActionMessage('Draft saved successfully to local storage.');
  };

  const handleLoadDraft = () => {
    const saved = localStorage.getItem('cms_invoice_draft');
    if (saved) {
      try {
        const draft = JSON.parse(saved);
        if (draft.seller) setSeller(draft.seller);
        if (draft.client) setClient(draft.client);
        if (draft.invoiceNo) setInvoiceNo(draft.invoiceNo);
        if (draft.issueDate) setIssueDate(draft.issueDate);
        if (draft.dueDate) setDueDate(draft.dueDate);
        if (draft.poNumber) setPoNumber(draft.poNumber);
        if (draft.items) setItems(draft.items);
        if (draft.bankDetails) setBankDetails(draft.bankDetails);
        if (draft.taxRate !== undefined) setTaxRate(draft.taxRate);
        if (draft.currencySymbol) setCurrencySymbol(draft.currencySymbol);
        setActionMessage('Draft loaded successfully.');
      } catch (err) {
        setActionMessage('Failed to load draft: invalid data.');
      }
    } else {
      setActionMessage('No saved draft found.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the invoice to defaults? All changes will be lost.')) {
      setSeller(DEFAULT_SELLER);
      setClient(DEFAULT_CLIENT);
      setInvoiceNo('CMS-2026-2');
      setIssueDate('2026-06-26');
      setDueDate('2026-07-03');
      setPoNumber('CMS0002');
      setItems(DEFAULT_ITEMS);
      setBankDetails(DEFAULT_BANK_DETAILS);
      setTaxRate(20);
      setCurrencySymbol('£');
      setActionMessage('Invoice reset to default.');
    }
  };

  return (
    <div className="bg-zinc-100 min-h-screen text-zinc-900 font-sans selection:bg-zinc-300 selection:text-black print:bg-white print:text-black">
      
      {/* Top action bar (hidden on print) */}
      <div className="no-print bg-black text-white py-4 px-6 fixed top-0 left-0 right-0 z-50 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs tracking-widest uppercase hover:text-zinc-400 transition-colors duration-300 self-start sm:self-center"
        >
          <ArrowLeft className="w-4 h-4" /> Back to CMS Holdings
        </button>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-end">
          {actionMessage && (
            <span className="text-xs text-zinc-400 font-medium flex items-center gap-1.5 animate-pulse bg-white/10 px-3 py-1 rounded">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              {actionMessage}
            </span>
          )}

          <button
            onClick={handleReset}
            title="Reset to default templates"
            className="flex items-center justify-center p-2 border border-white/20 hover:border-white/60 hover:bg-white/10 text-white transition-all duration-300 rounded"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="sr-only sm:not-sr-only sm:text-xs sm:font-semibold sm:tracking-widest sm:uppercase sm:ml-2">Reset</span>
          </button>

          <button
            onClick={handleLoadDraft}
            title="Load last saved draft from localStorage"
            className="flex items-center justify-center p-2 border border-white/20 hover:border-white/60 hover:bg-white/10 text-white transition-all duration-300 rounded"
          >
            <FileText className="w-4 h-4" />
            <span className="sr-only sm:not-sr-only sm:text-xs sm:font-semibold sm:tracking-widest sm:uppercase sm:ml-2">Load</span>
          </button>

          <button
            onClick={handleSaveDraft}
            title="Save draft locally"
            className="flex items-center justify-center p-2 border border-white/20 hover:border-white/60 hover:bg-white/10 text-white transition-all duration-300 rounded"
          >
            <Save className="w-4 h-4" />
            <span className="sr-only sm:not-sr-only sm:text-xs sm:font-semibold sm:tracking-widest sm:uppercase sm:ml-2">Save Draft</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-cms-taupe hover:bg-cms-taupe-dark text-black px-4 py-2 text-xs font-semibold tracking-widest uppercase transition-all duration-300 rounded"
          >
            <Printer className="w-4 h-4" /> Save as PDF / Print
          </button>
        </div>
      </div>

      {/* Main document container */}
      <div className="print-container print-avoid-break max-w-4xl mx-auto pt-28 pb-20 px-6 md:px-12 bg-white shadow-lg min-h-screen mt-0 sm:mt-6 print:shadow-none print:pt-2 print:pb-2 print:px-8 print:mt-0 print:bg-white print:min-h-0">
        <div className="w-full flex flex-col justify-between">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start border-b-2 border-cms-black pb-10 print:pb-3">
                  <div className="mb-6 md:mb-0 space-y-3 max-w-sm">
                    <div className="text-2xl font-serif tracking-widest font-bold text-cms-black uppercase">
                      CMS HOLDINGS
                    </div>
                    <div className="text-xs text-cms-text-main/70 space-y-1 font-sans">
                      <EditableInput
                        value={seller.companyName}
                        onChange={(val) => setSeller({ ...seller, companyName: val })}
                        className="font-semibold text-cms-black"
                      />
                      <EditableInput
                        value={seller.addressLine1}
                        onChange={(val) => setSeller({ ...seller, addressLine1: val })}
                      />
                      <EditableInput
                        value={seller.addressLine2}
                        onChange={(val) => setSeller({ ...seller, addressLine2: val })}
                      />
                      <EditableInput
                        value={seller.email}
                        onChange={(val) => setSeller({ ...seller, email: val })}
                      />
                      <EditableInput
                        value={seller.phone}
                        onChange={(val) => setSeller({ ...seller, phone: val })}
                      />
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] font-semibold text-cms-text-main/50 uppercase tracking-wider whitespace-nowrap">VAT:</span>
                        <EditableInput
                          value={seller.vatNumber}
                          onChange={(val) => setSeller({ ...seller, vatNumber: val })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-right md:w-64 space-y-2">
                    <h1 className="text-4xl font-serif font-light tracking-widest text-cms-taupe uppercase">
                      Invoice
                    </h1>
                    
                    <div className="text-xs space-y-1 text-cms-text-main/80 pt-4">
                      <div className="flex justify-between items-center gap-2">
                        <span className="font-semibold text-cms-text-main/60 uppercase tracking-wider text-[10px]">Invoice #</span>
                        <div className="w-36 text-right">
                          <EditableInput value={invoiceNo} onChange={setInvoiceNo} className="text-right font-bold text-cms-black" />
                        </div>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <span className="font-semibold text-cms-text-main/60 uppercase tracking-wider text-[10px]">Issue Date</span>
                        <div className="w-36 text-right">
                          <EditableInput type="date" value={issueDate} onChange={setIssueDate} className="text-right" />
                        </div>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <span className="font-semibold text-cms-text-main/60 uppercase tracking-wider text-[10px]">Due Date</span>
                        <div className="w-36 text-right">
                          <EditableInput type="date" value={dueDate} onChange={setDueDate} className="text-right" />
                        </div>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <span className="font-semibold text-cms-text-main/60 uppercase tracking-wider text-[10px]">Reference / PO</span>
                        <div className="w-36 text-right">
                          <EditableInput value={poNumber} onChange={setPoNumber} className="text-right" placeholder="e.g. PO-12345" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Billed To / Client Section */}
                <div className="py-10 print:py-3 border-b border-neutral-100 flex flex-col md:flex-row justify-between gap-8 print:gap-4">
                  <div className="max-w-sm space-y-2">
                    <h3 className="text-[10px] font-sans tracking-[0.2em] uppercase font-bold text-cms-taupe-dark">
                      Billed To:
                    </h3>
                    <div className="text-xs text-cms-text-main/80 space-y-1 font-sans">
                      <EditableInput
                        value={client.name}
                        onChange={(val) => setClient({ ...client, name: val })}
                        className="font-bold text-cms-black text-sm"
                        placeholder="Client Contact Name"
                      />
                      <EditableInput
                        value={client.company}
                        onChange={(val) => setClient({ ...client, company: val })}
                        className="font-semibold text-cms-black"
                        placeholder="Client Company Name"
                      />
                      <EditableInput
                        value={client.addressLine1}
                        onChange={(val) => setClient({ ...client, addressLine1: val })}
                        placeholder="Address Line 1"
                      />
                      <EditableInput
                        value={client.addressLine2}
                        onChange={(val) => setClient({ ...client, addressLine2: val })}
                        placeholder="Address Line 2"
                      />
                      <EditableInput
                        value={client.email}
                        onChange={(val) => setClient({ ...client, email: val })}
                        placeholder="Email Address"
                      />
                    </div>
                  </div>

                  {/* Settings Tool Panel (no-print) */}
                  <div className="no-print bg-cms-grey-light/50 p-4 border border-black/5 rounded text-xs space-y-3 max-w-xs self-start md:w-64">
                    <h4 className="font-bold text-cms-black uppercase tracking-wider text-[9px]">Invoice Settings</h4>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-cms-text-main/60">Currency:</span>
                      <select 
                        value={currencySymbol} 
                        onChange={(e) => setCurrencySymbol(e.target.value)}
                        className="bg-white border border-neutral-200 rounded px-1.5 py-0.5 text-cms-black focus:outline-none"
                      >
                        <option value="£">GBP (£)</option>
                        <option value="$">USD ($)</option>
                        <option value="€">EUR (€)</option>
                        <option value="¥">JPY (¥)</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-cms-text-main/60">VAT / Tax Rate (%):</span>
                      <input 
                        type="number"
                        value={taxRate} 
                        onChange={(e) => setTaxRate(parseFloat(e.target.value) || 0)}
                        className="bg-white border border-neutral-200 rounded px-1.5 py-0.5 w-16 text-right text-cms-black focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Itemized Grid Table */}
                <div className="py-8 print:py-2">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-cms-black text-[10px] font-sans tracking-widest uppercase text-cms-text-main/60">
                        <th className="py-3 print:py-1 font-semibold w-12 text-center">#</th>
                        <th className="py-3 print:py-1 font-semibold">Description</th>
                        <th className="py-3 print:py-1 font-semibold w-24 text-right">Quantity</th>
                        <th className="py-3 print:py-1 font-semibold w-28 text-right">Rate</th>
                        <th className="py-3 print:py-1 font-semibold w-28 text-right">Amount</th>
                        <th className="py-3 print:py-1 font-semibold w-10 text-center no-print"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, idx) => (
                        <tr key={item.id} className="border-b border-neutral-100 group align-top text-sm">
                          <td className="py-4 print:py-1 text-center text-xs text-cms-text-main/40 font-mono">
                            {idx + 1}
                          </td>
                          <td className="py-4 print:py-1">
                            <EditableTextArea
                              value={item.description}
                              onChange={(val) => handleItemChange(item.id, 'description', val)}
                              className="font-medium text-cms-black min-h-[36px]"
                              placeholder="Describe services rendered or products sold..."
                              rows={2}
                            />
                          </td>
                          <td className="py-4 print:py-1 text-right">
                            <EditableInput
                              type="number"
                              step="any"
                              value={item.quantity}
                              onChange={(val) => handleItemChange(item.id, 'quantity', val)}
                              className="text-right font-mono"
                              placeholder="1"
                            />
                          </td>
                          <td className="py-4 print:py-1 text-right">
                            <div className="flex items-center justify-end gap-0.5 font-mono">
                              <span className="text-cms-text-main/40">{currencySymbol}</span>
                              <EditableInput
                                type="number"
                                step="any"
                                value={item.rate}
                                onChange={(val) => handleItemChange(item.id, 'rate', val)}
                                className="text-right w-20"
                                placeholder="0.00"
                              />
                            </div>
                          </td>
                          <td className="py-4 print:py-1 text-right font-semibold font-mono text-cms-black">
                            {currencySymbol}{((item.quantity || 0) * (item.rate || 0)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </td>
                          <td className="py-4 print:py-1 text-center no-print">
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-neutral-400 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-1"
                              title="Delete Item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {/* Add Row Button (no-print) */}
                  <div className="no-print pt-6">
                    <button
                      onClick={addItem}
                      className="flex items-center gap-1.5 border border-dashed border-neutral-300 hover:border-cms-taupe text-cms-text-main/70 hover:text-cms-black px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-all duration-300"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Line Item
                    </button>
                  </div>
                </div>

                {/* Summary / Calculations */}
                <div className="flex flex-col md:flex-row justify-between items-start py-8 print:py-2 gap-8 border-t border-neutral-100">
                  
                  {/* Bank Details Section */}
                  <div className="bg-[#FAF9F5] p-6 rounded border border-black/5 w-full md:max-w-md space-y-4 print:bg-white print:border-none print:p-0 print:max-w-xs">
                    <h3 className="text-[10px] font-sans tracking-[0.2em] uppercase font-bold text-cms-taupe-dark">
                      Payment Details:
                    </h3>
                    
                    <div className="text-xs space-y-2 text-cms-text-main/80 font-sans">
                      <div className="grid grid-cols-3 gap-1">
                        <span className="font-semibold text-cms-text-main/50 uppercase tracking-wider text-[9px]">Bank:</span>
                        <div className="col-span-2">
                          <EditableInput
                            value={bankDetails.bankName}
                            onChange={(val) => setBankDetails({ ...bankDetails, bankName: val })}
                            className="font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1">
                        <span className="font-semibold text-cms-text-main/50 uppercase tracking-wider text-[9px]">Beneficiary:</span>
                        <div className="col-span-2">
                          <EditableInput
                            value={bankDetails.accountName}
                            onChange={(val) => setBankDetails({ ...bankDetails, accountName: val })}
                            className="font-medium text-cms-black"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1">
                        <span className="font-semibold text-cms-text-main/50 uppercase tracking-wider text-[9px]">Sort Code:</span>
                        <div className="col-span-2">
                          <EditableInput
                            value={bankDetails.sortCode}
                            onChange={(val) => setBankDetails({ ...bankDetails, sortCode: val })}
                            className="font-mono font-medium text-cms-black"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-1">
                        <span className="font-semibold text-cms-text-main/50 uppercase tracking-wider text-[9px]">Account No:</span>
                        <div className="col-span-2">
                          <EditableInput
                            value={bankDetails.accountNumber}
                            onChange={(val) => setBankDetails({ ...bankDetails, accountNumber: val })}
                            className="font-mono font-medium text-cms-black"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-[10px] text-cms-text-main/50 leading-relaxed italic border-t border-black/5 pt-3 print:pt-1.5 print:border-none">
                      Note: Please include the Invoice Number <span className="font-mono font-bold not-italic text-cms-black">{invoiceNo}</span> as the payment reference.
                    </p>
                  </div>

                  {/* Subtotal, VAT, Total Due */}
                  <div className="w-full md:w-72 space-y-3 text-sm text-right">
                    <div className="flex justify-between items-center text-cms-text-main/60 py-1">
                      <span>Subtotal</span>
                      <span className="font-mono font-medium text-cms-black">
                        {currencySymbol}{subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>

                    {taxRate > 0 && (
                      <div className="flex justify-between items-center text-cms-text-main/60 py-1">
                        <span>VAT ({taxRate}%)</span>
                        <span className="font-mono font-medium text-cms-black">
                          {currencySymbol}{taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between items-center border-t border-cms-black pt-4 pb-2 text-base font-bold">
                      <span className="uppercase tracking-wider font-serif">Total Due</span>
                      <span className="font-mono text-lg text-cms-black">
                        {currencySymbol}{total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Notes */}
                <div className="mt-16 print:mt-4 pt-10 print:pt-2 border-t border-neutral-100 text-center space-y-2">
                  <p className="font-serif italic text-sm text-cms-text-main/80">
                    Thank you for your business.
                  </p>
                  <p className="text-[9px] text-cms-text-main/40 uppercase tracking-[0.2em] font-sans">
                    CMS Holdings Partnership Limited • Incorporated in the United Kingdom
                  </p>
                </div>

        </div>
      </div>
    </div>
  );
};

export default InvoiceTemplate;
