import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { CreditCard, CheckCircle, AlertCircle, ArrowLeft, Download } from "lucide-react";

// --- SKELETON COMPONENTS ---
const SkeletonPaymentRow = () => (
  <tr className="animate-pulse">
    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-3/4"></div></td>
    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
    <td className="p-4"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
    <td className="p-4 text-center"><div className="h-6 bg-gray-200 rounded w-24 mx-auto"></div></td>
  </tr>
);

const SkeletonPaymentCard = () => (
  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm animate-pulse mb-4 flex flex-col gap-3">
    <div className="flex justify-between items-start">
      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
      <div className="h-5 bg-gray-200 rounded w-16"></div>
    </div>
    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
    <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-100">
      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
      <div className="h-5 bg-gray-200 rounded w-20"></div>
    </div>
  </div>
);

export default function PaymentHistory() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.get('/payment-history/')
      .then(res => {
        setPayments(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(true);
        setLoading(false);
      });
  }, []);

  // --- SKELETON LOADING STATE ---
  if (loading) {
    return (
      <div className="max-w-5xl mx-auto pb-12">
        {/* HEADER SKELETON */}
        <div className="mb-8 animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-96"></div>
        </div>

        {/* DESKTOP TABLE SKELETON */}
        <div className="hidden md:block card p-0 overflow-hidden shadow-sm border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="p-4"><div className="h-4 bg-gray-200 rounded w-24"></div></th>
                <th className="p-4"><div className="h-4 bg-gray-200 rounded w-12"></div></th>
                <th className="p-4"><div className="h-4 bg-gray-200 rounded w-16"></div></th>
                <th className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></th>
                <th className="p-4 text-center"><div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[...Array(5)].map((_, i) => (
                <SkeletonPaymentRow key={i} />
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARD SKELETON */}
        <div className="md:hidden">
          {[...Array(4)].map((_, i) => (
            <SkeletonPaymentCard key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) return <div className="p-8 text-center text-red-500 flex justify-center gap-2"><AlertCircle/> Failed to load payment history.</div>;

  return (
    <div className="max-w-5xl mx-auto pb-12">
      
      {/* Page Header */}
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-2 flex items-center gap-2">
          <CreditCard size={28} className="text-brand-blue md:w-8 md:h-8" /> Payment History
        </h2>
        <p className="text-sm md:text-base text-brand-muted">View all your successful course enrollments and receipts.</p>
      </div>

      {/* DESKTOP TABLE VIEW */}
      <div className="hidden md:block card p-0 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-brand-border">
            <tr>
              <th className="p-4 font-bold text-brand-navy">Course Title</th>
              <th className="p-4 font-bold text-brand-navy">Date</th>
              <th className="p-4 font-bold text-brand-navy">Amount</th>
              <th className="p-4 font-bold text-brand-navy">Reference</th>
              <th className="p-4 font-bold text-brand-navy text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {payments.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4">
                  <Link to={`/app/courses/${payment.course_slug}`} className="font-bold text-brand-navy hover:text-brand-blue transition-colors">
                    {payment.course_title}
                  </Link>
                </td>
                <td className="p-4 text-brand-muted">
                  {new Date(payment.date).toLocaleDateString(undefined, {
                    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}
                </td>
                <td className="p-4 font-medium text-brand-navy">
                  ₦{Number(payment.amount).toLocaleString()}
                </td>
                <td className="p-4 text-xs font-mono text-brand-muted">
                  {payment.reference || "N/A"}
                </td>
                <td className="p-4 text-center">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded w-fit">
                    <CheckCircle size={12}/> Successful
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARD VIEW */}
      <div className="md:hidden space-y-4">
        {payments.map((payment) => (
          <div key={payment.id} className="bg-white p-4 rounded-xl border border-brand-border shadow-sm flex flex-col gap-3">
            <div className="flex justify-between items-start gap-3">
              <Link to={`/app/courses/${payment.course_slug}`} className="font-bold text-brand-navy text-sm hover:text-brand-blue transition-colors line-clamp-2">
                {payment.course_title}
              </Link>
              <span className="text-sm font-black text-brand-navy whitespace-nowrap">
                ₦{Number(payment.amount).toLocaleString()}
              </span>
            </div>
            
            <div className="text-xs text-brand-muted">
              {new Date(payment.date).toLocaleDateString(undefined, {
                year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
              })}
            </div>

            <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-100">
              <div className="text-[10px] font-mono text-brand-muted truncate max-w-[50%]">
                Ref: {payment.reference || "N/A"}
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-1 rounded">
                <CheckCircle size={10}/> Successful
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* EMPTY STATE */}
      {payments.length === 0 && (
        <div className="card text-center p-12 border-dashed border-2">
          <CreditCard size={48} className="text-gray-300 mb-4 mx-auto" />
          <h3 className="text-lg font-bold text-brand-navy mb-1">No payments yet</h3>
          <p className="text-brand-muted text-sm mb-6">You haven't purchased any courses yet.</p>
          <Link to="/app/courses" className="btn-primary inline-block">Browse Catalogue</Link>
        </div>
      )}
      
    </div>
  );
}