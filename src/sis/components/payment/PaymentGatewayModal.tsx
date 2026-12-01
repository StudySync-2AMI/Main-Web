import React, { useState } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  Printer, 
  Download, 
  Smartphone, 
  QrCode, 
  Copy, 
  Check, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { mockStudentProfile } from '../../data/sisData';
import { useTranslation } from '../../../shared/LanguageContext';

interface PaymentGatewayModalProps {
  totalAmount: number;
  courseCount: number;
  totalCredits: number;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  totalAmount,
  courseCount,
  totalCredits,
  onClose,
  onPaymentSuccess,
}) => {
  const { t } = useTranslation('sis');
  const [method, setMethod] = useState<'fawry' | 'card' | 'wallet'>('fawry');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [copiedFawry, setCopiedFawry] = useState(false);

  // Card form state
  const [cardNumber, setCardNumber] = useState('4129 8832 9901 4452');
  const [cardHolder, setCardHolder] = useState('KAREEM TAREK AHMED');
  const [expiry, setExpiry] = useState('08/28');
  const [cvv, setCvv] = useState('834');

  // Wallet form state
  const [walletPhone, setWalletPhone] = useState('01098765432');
  const [walletProvider, setWalletProvider] = useState('Vodafone Cash');

  const fawryCode = '924819402';

  const handleCopyFawry = () => {
    navigator.clipboard.writeText(fawryCode);
    setCopiedFawry(true);
    setTimeout(() => setCopiedFawry(false), 2000);
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsPaid(true);
      onPaymentSuccess();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl border border-slate-200 overflow-hidden relative">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              Official University Payment Gateway
            </span>
            <h3 className="font-extrabold text-slate-900 text-lg mt-1">
              {isPaid ? 'Payment Confirmed & Registered' : 'Tuition & Registration Fee Payment'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 font-bold text-lg p-1"
          >
            ✕
          </button>
        </div>

        {!isPaid ? (
          <div className="mt-5 space-y-6">
            {/* Amount Summary */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Selected Registration Load</p>
                <p className="text-sm font-bold text-slate-800">
                  {courseCount} Courses • {totalCredits} Credit Hours
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Total Dues to Pay</p>
                <p className="text-xl font-black text-blue-700">{totalAmount.toLocaleString()} EGP</p>
              </div>
            </div>

            {/* Payment Method Selector Tabs */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Choose Payment Method:
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setMethod('fawry')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    method === 'fawry'
                      ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold text-xs text-amber-900 mb-1">Fawry Pay</div>
                  <div className="text-[10px] text-slate-500">Reference Number</div>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod('card')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    method === 'card'
                      ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold text-xs text-blue-900 mb-1">Bank Card</div>
                  <div className="text-[10px] text-slate-500">Visa / Meeza / MC</div>
                </button>

                <button
                  type="button"
                  onClick={() => setMethod('wallet')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    method === 'wallet'
                      ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="font-bold text-xs text-emerald-900 mb-1">Smart Wallet</div>
                  <div className="text-[10px] text-slate-500">Vodafone / InstaPay</div>
                </button>
              </div>
            </div>

            {/* Method Details */}
            {method === 'fawry' && (
              <div className="bg-amber-50/40 border border-amber-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-900">
                    Fawry Pay Service Code (788 - Univ Tuition)
                  </span>
                  <span className="text-[10px] text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full font-bold">
                    Valid for 48 Hours
                  </span>
                </div>

                <div className="bg-white border border-amber-300 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">REFERENCE CODE:</span>
                    <span className="font-mono text-xl font-black text-slate-900 tracking-wider">
                      {fawryCode}
                    </span>
                  </div>
                  <button
                    onClick={handleCopyFawry}
                    className="flex items-center gap-1 text-xs bg-amber-100 hover:bg-amber-200 text-amber-900 px-3 py-1.5 rounded-lg font-semibold transition-colors"
                  >
                    {copiedFawry ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedFawry ? 'Copied' : 'Copy Code'}</span>
                  </button>
                </div>

                <p className="text-[11px] text-amber-800 leading-relaxed">
                  {t('ui.sis_components_payment_PaymentGatewayModal.fawry_instructions', { code: fawryCode })}
                </p>
              </div>
            )}

            {method === 'card' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Card Number
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      placeholder="MM/YY"
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-mono focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      CVV / Security Code
                    </label>
                    <input
                      type="password"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      maxLength={4}
                      className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-mono focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg uppercase focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            {method === 'wallet' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Select Smart Wallet Provider
                  </label>
                  <select
                    value={walletProvider}
                    onChange={(e) => setWalletProvider(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    <option value="Vodafone Cash">{t('ui.sis_components_payment_PaymentGatewayModal.wallet_vodafone')}</option>
                    <option value="InstaPay">{t('ui.sis_components_payment_PaymentGatewayModal.wallet_instapay')}</option>
                    <option value="Orange Cash">{t('ui.sis_components_payment_PaymentGatewayModal.wallet_orange')}</option>
                    <option value="Etisalat Cash">{t('ui.sis_components_payment_PaymentGatewayModal.wallet_etisalat')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Registered Mobile Number / IPA
                  </label>
                  <input
                    type="text"
                    value={walletPhone}
                    onChange={(e) => setWalletPhone(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-300 rounded-lg font-mono focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            )}

            {/* Submit Payment Button */}
            <div className="pt-2">
              <button
                onClick={handleSimulatePayment}
                disabled={isProcessing}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Secure Payment with University Gateway...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Confirm & Complete Registration Payment</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Payment Success Voucher */
          <div className="mt-6 space-y-6 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-50">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-xl font-black text-slate-900">Payment Successful!</h4>
              <p className="text-xs text-slate-500 mt-1">
                Your courses have been officially confirmed and registered in the Student Information System.
              </p>
            </div>

            {/* Official Receipt Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Student Name:</span>
                <span className="font-bold text-slate-800">{mockStudentProfile.fullName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Academic ID:</span>
                <span className="font-bold text-slate-800">{mockStudentProfile.id}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Amount Paid:</span>
                <span className="font-black text-emerald-700">{totalAmount.toLocaleString()} EGP</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Transaction Ref:</span>
                <span className="font-mono text-slate-800">TXN-{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-slate-500">Academic Term:</span>
                <span className="font-semibold text-blue-700">Spring 2027</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Receipt</span>
              </button>

              <button
                onClick={onClose}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

