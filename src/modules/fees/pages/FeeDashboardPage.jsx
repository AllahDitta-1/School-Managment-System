import React from "react";
import { Link } from "react-router-dom";
import { DollarSign, AlertCircle } from "lucide-react";
import { useFees } from "../../../store/FeeContext";

const FeeDashboardPage = () => {
  const { getStats } = useFees();

  // getStats now returns { totalCollected, outstanding, totalInvoices }
  const stats = getStats() || {};
  const totalCollected = stats.totalCollected || 0;
  const outstanding = stats.outstanding || 0;
  const totalInvoices = stats.totalInvoices || 0;

  const totalAmount = totalCollected + outstanding;

  const paidPercent =
    totalAmount > 0 ? (totalCollected / totalAmount) * 100 : 0;
  const outstandingPercent =
    totalAmount > 0 ? (outstanding / totalAmount) * 100 : 0;

  const formatMoney = (amount) =>
    `RS ${(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Fees Dashboard</h1>
        <p className="text-sm text-gray-500">
          Overview of fee collection and outstanding dues.
        </p>
      </div>

      {/* Top summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Collected"
          value={formatMoney(totalCollected)}
          description="All paid invoices"
          tone="positive"
        />
        <SummaryCard
          title="Outstanding"
          value={formatMoney(outstanding)}
          description="All unpaid invoices"
          tone="warning"
        />
        <SummaryCard
          title="Total Invoices"
          value={totalInvoices}
          description="Across all students"
        />
      </div>

      {/* Collection ratio panel */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-2">
          Collection Ratio
        </h2>
        <p className="text-xs text-gray-500 mb-4">
          Share of paid vs outstanding amounts (based on current invoices).
        </p>

        {totalAmount === 0 ? (
          <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 border border-dashed border-gray-200 rounded-lg px-3 py-2">
            <AlertCircle className="w-4 h-4 text-gray-400" />
            <span>No fee data yet. Add some invoices to see statistics.</span>
          </div>
        ) : (
          <>
            {/* Bar */}
            <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden mb-3 flex">
              <div
                className="bg-emerald-500 h-full"
                style={{ width: `${paidPercent}%` }}
              />
              <div
                className="bg-amber-400 h-full"
                style={{ width: `${outstandingPercent}%` }}
              />
            </div>

            {/* Legend */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-gray-600 gap-2">
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded bg-emerald-500" />
                <span>
                  Paid:{" "}
                  <strong>{paidPercent.toFixed(1)}%</strong> (
                  {formatMoney(totalCollected)})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 rounded bg-amber-400" />
                <span>
                  Remaining Amount:{" "}
                  <strong>{outstandingPercent.toFixed(1)}%</strong> (
                  {formatMoney(outstanding)})
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const SummaryCard = ({ title, value, description, tone }) => {
  const toneClass =
    tone === "positive"
      ? "text-emerald-600"
      : tone === "warning"
      ? "text-amber-600"
      : "text-gray-800";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start gap-3">
      <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
        <DollarSign className="w-5 h-5" />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {title}
        </p>
        <p className={`text-xl font-bold mt-1 ${toneClass}`}>{value}</p>
        <p className="text-[11px] text-gray-500 mt-1">{description}</p>
      </div>
    </div>
  );
};

export default FeeDashboardPage;