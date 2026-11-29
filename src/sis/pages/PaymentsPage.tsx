import React, { useState } from 'react';
import { mockCurrentInvoice, mockTransactions, mockStudentProfile } from '../data/sisData';
import { PaymentGatewayModal } from '../components/payment/PaymentGatewayModal';
import { 
  CreditCard, 
  DollarSign, 
  Clock, 
  Receipt, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  Printer, 
  Download,
  ArrowRight
} from 'lucide-react';

export const PaymentsPage: React.FC = () => {
  const [invoice, setInvoice] = useState(mockCurrentInvoice);
  const [showModal, setShowModal] = useState(false);
  const [copiedFawry, setCopiedFawry] = useState(false);

  const handleCopyFawry = () => {
    if (!invoice.fawryRefCode) return;
    navigator.clipboard.writeText(invoice.fawryRefCode);
    setCopiedFawry(true);
    setTimeout(() => setCopiedFawry(false), 2000);
  };

  const handlePaymentSuccess = () => {
    setInvoice({
      ...invoice,
      status: 'Paid',
      paidAt: new Date().toISOString().split('T')[0],
      transactionId: 'TXN-SPRING27-84920',
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            University Financial Gate
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            Tuition Fees & Payment Gateway
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Electronic payment portal powered by Egyptian University Payment Hub (Fawry, Meeza, Visa, Vodafone Cash).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-400 block">Student Billing Account</span>
            <span className="text-xs font-bold text-slate-800">ID: {mockStudentProfile.id}</span>
          </div>
          <button
            onClick={() => window.print()}
            className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition-colors"
            title="Print Account Statement"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Current Invoice */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs text-slate-400 block">Invoice #{invoice.invoiceNumber}</span>
                <h3 className="font-bold text-slate-900 text-base">{invoice.semester} Registration Dues</h3>
              </div>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border ${
                  invoice.status === 'Paid'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200'
                }`}
              >
                {invoice.status === 'Paid' ? 'Paid & Settled' : 'Payment Pending'}
              </span>
            </div>

            {/* Itemized Table */}
            <div className="divide-y divide-slate-100 text-xs">
              {invoice.items.map((item, idx) => (
                <div key={idx} className="py-3 flex justify-between items-center">
                  <span className="font-semibold text-slate-700">{item.description}</span>
                  <span className="font-bold text-slate-900">
                    {item.amount.toLocaleString()} {invoice.currency}
                  </span>
                </div>
              ))}

              <div className="pt-4 flex justify-between items-center text-sm font-black text-slate-900">
                <span>Total Amount Due:</span>
                <span className="text-blue-700 text-lg">
                  {invoice.totalAmount.toLocaleString()} {invoice.currency}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            {invoice.status !== 'Paid' ? (
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => setShowModal(true)}
                  className="w-full sm:w-auto flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Pay with Bank Card / Smart Wallet</span>
                </button>
              </div>
            ) : (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Settled on {invoice.paidAt} via {invoice.transactionId}</span>
                </div>
                <button
                  onClick={() => window.print()}
                  className="font-bold underline text-emerald-900"
                >
                  Receipt
                </button>
              </div>
            )}
          </div>

          {/* Past Transactions Table */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">
              Settled Transaction History
            </h3>

            <div className="divide-y divide-slate-100 text-xs">
              {mockTransactions.map((tx) => (
                <div key={tx.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800">{tx.referenceNumber}</p>
                    <span className="text-[11px] text-slate-400">
                      Paid via {tx.method.toUpperCase()} on {tx.date}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-slate-900 block">
                      {tx.amount.toLocaleString()} {tx.currency}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                      Completed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fawry Reference Card (Egyptian University standard) */}
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-600 text-white rounded-3xl p-6 shadow-lg space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase tracking-wider bg-black/20 px-2.5 py-1 rounded-full">
                Fawry Pay Portal
              </span>
              <span className="text-xs bg-white text-amber-900 font-bold px-2 py-0.5 rounded">
                Code: 788
              </span>
            </div>

            <div>
              <p className="text-xs text-amber-100">Fawry Payment Reference Number:</p>
              <div className="text-3xl font-black font-mono tracking-wider mt-1">
                {invoice.fawryRefCode}
              </div>
            </div>

            <button
              onClick={handleCopyFawry}
              className="w-full py-2.5 bg-white text-amber-900 hover:bg-amber-50 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              {copiedFawry ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedFawry ? 'Reference Code Copied!' : 'Copy Reference Code'}</span>
            </button>

            <div className="pt-2 border-t border-amber-400/40 text-[11px] text-amber-50 leading-relaxed space-y-1">
              <p>• Pay at any Fawry retail point or machine in Egypt.</p>
              <p>• Your registration updates automatically within 5 minutes of payment.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Gateway Modal */}
      {showModal && (
        <PaymentGatewayModal
          totalAmount={invoice.totalAmount}
          courseCount={5}
          totalCredits={15}
          onClose={() => setShowModal(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

