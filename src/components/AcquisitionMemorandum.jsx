import React from 'react';
import { ArrowLeft, Printer, ShieldAlert, Award, Target, TrendingUp, AlertCircle } from 'lucide-react';

const AcquisitionMemorandum = ({ onBack }) => {
  const printPage = () => {
    window.print();
  };

  return (
    <div className="bg-cms-grey-light min-h-screen text-cms-black font-sans selection:bg-cms-platinum selection:text-black print:bg-white print:text-black">
      {/* Top action bar (hidden on print) */}
      <div className="no-print bg-black text-white py-4 px-6 fixed top-0 left-0 right-0 z-50 flex justify-between items-center shadow-md">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs tracking-widest uppercase hover:text-cms-platinum transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4" /> Back to CMS Holdings
        </button>
        <div className="flex items-center gap-4">
          <span className="text-[10px] uppercase tracking-widest text-white/50 border border-white/20 px-2.5 py-1 rounded">
            Confidential • Lender presentation
          </span>
          <button
            onClick={printPage}
            className="flex items-center gap-2 bg-cms-platinum hover:bg-cms-taupe-dark text-black px-4 py-2 text-xs font-semibold tracking-widest uppercase transition-all duration-300"
          >
            <Printer className="w-4 h-4" /> Save as PDF / Print
          </button>
        </div>
      </div>

      {/* Main document container */}
      <div className="print-container max-w-5xl mx-auto pt-24 pb-20 px-6 md:px-12 lg:px-16 bg-white shadow-lg min-h-screen print:shadow-none print:pt-0 print:pb-0 print:px-0">
        <table className="print-layout-table w-full border-none border-spacing-0 border-collapse">
          <thead className="print-layout-thead hidden print:table-header-group">
            <tr className="print-layout-tr">
              <td className="print-layout-td h-0 print:h-[2cm] border-none p-0"></td>
            </tr>
          </thead>
          <tbody className="print-layout-tbody">
            <tr className="print-layout-tr">
              <td className="print-layout-td border-none p-0">
                
        {/* Cover page */}
        <div className="print-cover-page h-[90vh] flex flex-col justify-between border-b-2 border-cms-black pb-12 print:h-screen print:border-none print:pb-0 print:justify-center">
          <div className="mt-8 print:mt-2">
            <p className="text-xs tracking-[0.4em] uppercase font-semibold text-cms-taupe-dark mb-4">
              Confidential acquisition memorandum
            </p>
            <div className="w-16 h-1 bg-cms-black mb-12 print:mb-4"></div>
            
            <h1 className="text-5xl md:text-7xl font-serif leading-tight tracking-[0.15em] uppercase mb-6 print:mb-2 font-light">
              UK Football Trials<br />
              <span className="font-semibold text-cms-platinum">Limited</span>
            </h1>
            <p className="text-xl md:text-2xl font-serif text-cms-text-main/80 max-w-2xl leading-relaxed">
              A post acquisition business plan and operational structure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 print:gap-4 border-t border-black/10 pt-12 print:pt-4">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-cms-text-main/50 mb-2">Prepared by</p>
              <p className="text-sm font-semibold font-serif uppercase tracking-wider text-cms-black">Carl Spiller</p>
              <p className="text-xs text-cms-text-main/70">Proposed managing director</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-cms-text-main/50 mb-2">Acquiring entity</p>
              <p className="text-sm font-semibold font-serif uppercase tracking-wider text-cms-black">CMS Holdings and Partnership Limited</p>
              <p className="text-xs text-cms-text-main/70">Corporate acquisition vehicle</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-cms-text-main/50 mb-2">Date of proposal</p>
              <p className="text-xs font-semibold text-cms-black uppercase">June 2026</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-cms-text-main/50 mb-2">Target entity</p>
              <p className="text-xs font-semibold text-cms-black">UK Football Trials Limited (Company No: 08064971)</p>
            </div>
          </div>
        </div>

        {/* Regulatory Notice & Disclaimer */}
        <div className="print-page-break py-16 border-b border-black/10 print:py-12">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-6">Regulatory Notice & Disclaimer</h2>
          <div className="bg-cms-grey-light p-8 border border-cms-border text-xs leading-relaxed text-cms-text-main/80 space-y-4">
            <p className="font-semibold uppercase tracking-wider text-black">IMPORTANT REGULATORY DISCLOSURE AND LIMITATION OF DISTRIBUTION</p>
            <p>
              This document (the "Memorandum") is confidential and is being distributed on a strictly confidential basis. It is directed solely to prospective acquisition lenders, senior debt providers, and sophisticated institutional counterparties of CMS Holdings Partnership Limited (the "Relevant Persons"). Under no circumstances should this Memorandum be distributed, forwarded, copied, or shown to retail clients or members of the general public.
            </p>
            <p>
              CMS Holdings Partnership Limited does not raise, seek, or accept external investment deposits or managed capital from the general public. We operate strictly as a proprietary trading and private equity vehicle deploying our own balance sheet capital. The firm is not authorised or regulated by the UK Financial Conduct Authority (FCA).
            </p>
            <p>
              Accordingly, this Memorandum has not been reviewed, approved, or registered as a financial promotion with the FCA or any other regulatory body. The communication of this Memorandum is exempt from the restriction on financial promotions contained in Section 21 of the Financial Services and Markets Act 2000 ("FSMA") pursuant to the Financial Services and Markets Act 2000 (Financial Promotion) Order 2005 (the "Financial Promotion Order"). In particular, this communication is directed only at persons who are: (i) investment professionals within Article 19 of the Financial Promotion Order; (ii) high-net-worth companies, unincorporated associations, or partnerships within Article 49 of the Financial Promotion Order; or (iii) any other person to whom it may otherwise lawfully be communicated.
            </p>
            <p>
              Nothing in this Memorandum should be construed as investment, tax, legal, or financial advice. The recipient must conduct their own independent due diligence, commercial appraisal, and legal analysis. The transaction targets, financial summaries, and EBITDA metrics presented in this document are based on historical management figures and are for informational purposes only. Proprietary investments carry substantial risk, and there is no guarantee of return or debt service capability. Capital is fully at risk.
            </p>
          </div>
        </div>

        {/* Executive summary */}
        <div className="print-page-break py-16 border-b border-black/10 print:py-12">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-4">01 / Executive summary</h2>
          <h3 className="text-3xl font-serif mb-6 leading-tight">The transaction opportunity</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-cms-text-main/80 text-sm leading-relaxed">
            <p className="md:col-span-2">
              This document shows the plan for the acquisition and scale of UK Football Trials Limited (UKFT). UKFT is a market leading organisation for hosting independent football trials. It provides young footballers (ages 9 to 28) with exposure to professional and semi professional scouts from the Premier League, EFL and non league pyramid.
            </p>
            <div className="bg-cms-grey-light p-6 border-l-2 border-cms-taupe">
              <h4 className="font-serif text-lg text-cms-black mb-2">Key highlights</h4>
              <ul className="space-y-2 text-xs font-semibold tracking-wide">
                <li>• £1.1m revenue (FY26)</li>
                <li>• £396k adjusted EBITDA</li>
                <li>• 36% EBITDA margins</li>
                <li>• Zero Capex requirement</li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div className="border border-black/5 p-6 rounded bg-white">
              <h4 className="font-serif text-lg mb-3 font-bold">Transaction overview</h4>
              <p className="text-cms-text-main/70 leading-relaxed">
                The current founders are retiring and want to exit. They have agreed to a transaction value of £2,200,000 with £700,000 deferred over 2 years, structured to align payments with the company cash flow profile.
              </p>
            </div>
            <div className="border border-black/5 p-6 rounded bg-white">
              <h4 className="font-serif text-lg mb-3 font-bold">Strategic value creation</h4>
              <p className="text-cms-text-main/70 leading-relaxed">
                Carl Spiller has experience in sports management and athlete representation. Under CMS Holdings and Partnership Limited, UKFT will be operated as a standalone cash generating business to manage operations and scale bookings.
              </p>
            </div>
          </div>
        </div>

        {/* Leadership and operational structure */}
        <div className="py-16 border-b border-black/10 print:py-12 print-page-break">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-4">02 / Leadership and corporate structure</h2>
          <h3 className="text-3xl font-serif mb-6 leading-tight">Standalone corporate perimeter</h3>
          
          <p className="text-sm text-cms-text-main/70 leading-relaxed mb-8 max-w-3xl">
            The acquisition will be executed via the holding company CMS Holdings and Partnership Limited, with Carl Spiller assuming the role of managing director. UKFT will operate as a standalone business entity with a clear governance model to manage operations and cash flows.
          </p>

          {/* Visual corporate structure diagram */}
          <div className="bg-cms-grey-light p-8 rounded mb-10 flex flex-col items-center">
            <h4 className="text-[10px] uppercase tracking-widest text-cms-text-main/50 mb-8 font-semibold">Post acquisition corporate structure</h4>
            
            {/* Parent vehicle */}
            <div className="w-72 bg-black text-white p-5 text-center shadow-md border border-white/10 mb-6">
              <p className="text-[8px] uppercase tracking-widest text-cms-taupe">Acquisition vehicle / parent</p>
              <h5 className="font-serif text-sm font-bold tracking-wider mt-1">CMS HOLDINGS</h5>
              <p className="text-[9px] text-white/50">and Partnership Limited</p>
            </div>

            {/* Downward connector */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-0.5 h-10 bg-black/20"></div>
              <span className="text-[9px] uppercase tracking-wider text-cms-text-main/50 font-bold mt-1">
                100% share ownership
              </span>
            </div>

            {/* Standalone OpCo target */}
            <div className="w-full max-w-md bg-white text-black p-6 text-center shadow-md border border-cms-taupe rounded">
              <p className="text-[9px] uppercase tracking-widest text-cms-taupe-dark font-semibold font-bold">Operating entity (OpCo)</p>
              <h5 className="font-serif text-lg font-bold tracking-wider mt-1 mb-3">UK FOOTBALL TRIALS LTD</h5>
              <p className="text-xs text-cms-text-main/70 leading-relaxed mb-4">
                A standalone cash generating sports trial operator.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-black/5 text-[10px] uppercase font-bold text-cms-text-main/60">
                <div className="bg-cms-grey-light p-3 rounded">
                  Trial bookings and camps
                </div>
                <div className="bg-cms-grey-light p-3 rounded">
                  Digital upsells and video
                </div>
              </div>
            </div>

            {/* Description under diagram */}
            <div className="w-full max-w-md mt-6 text-center text-xs text-cms-text-main/60 leading-relaxed">
              All operating cash flows, trial booking fees, residential camp revenues and digital product sales remain strictly within the <strong>UK Football Trials Limited</strong> corporate perimeter to service the senior acquisition debt.
            </div>
          </div>
        </div>

        {/* Transaction structure */}
        <div className="print-page-break py-16 border-b border-black/10 print:py-12">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-4">03 / Transaction structure</h2>
          <h3 className="text-3xl font-serif mb-6 leading-tight">Sources and uses of capital</h3>
          
          <div className="mb-8">
            <p className="text-sm text-cms-text-main/70 leading-relaxed mb-6">
              The purchase price of £2,200,000 is structured to reduce upfront debt pressure and use the company cash flow profile:
            </p>
            <div className="border border-black/10 overflow-hidden rounded bg-cms-grey-light/30">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="bg-black text-white uppercase tracking-wider text-[10px]">
                    <th className="p-4 w-1/2">Uses of cash (day 1)</th>
                    <th className="p-4 text-right">Amount</th>
                    <th className="p-4 w-1/2 border-l border-white/20">Sources of cash (day 1)</th>
                    <th className="p-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  <tr>
                    <td className="p-4 font-medium text-cms-black">Upfront payment to seller</td>
                    <td className="p-4 text-right text-cms-black font-semibold">£1,500,000</td>
                    <td className="p-4 border-l border-black/10 font-medium text-cms-black">Senior bank debt (GGS)</td>
                    <td className="p-4 text-right text-cms-black font-semibold">£1,130,000</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-cms-black"></td>
                    <td className="p-4 text-right"></td>
                    <td className="p-4 border-l border-black/10 font-medium text-cms-black">Sponsor capital</td>
                    <td className="p-4 text-right text-cms-black font-semibold">£370,000</td>
                  </tr>
                  <tr className="bg-cms-grey-light font-bold text-sm text-cms-black">
                    <td className="p-4">Total cash required</td>
                    <td className="p-4 text-right">£1,500,000</td>
                    <td className="p-4 border-l border-black/10">Total capital raised</td>
                    <td className="p-4 text-right">£1,500,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="print-avoid-break bg-cms-grey-light p-6 rounded border-l-2 border-cms-black">
            <h4 className="font-serif text-sm font-bold text-cms-black uppercase tracking-wider mb-2">Deferred consideration detail</h4>
            <p className="text-xs text-cms-text-main/70 leading-relaxed">
              <strong>Subordinated seller loan note (VTB):</strong> The remaining £700,000 is deferred and paid in two equal instalments of <strong>£350,000</strong> at month 12 and month 24, funded from the operating profits of the business.
            </p>
          </div>

          {/* Post acquisition balance sheet restructuring and working capital detail */}
          <div className="print-avoid-break mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-black/5 pt-8">
            <div>
              <h4 className="font-serif text-sm font-bold text-cms-black uppercase tracking-wider mb-2">Balance sheet restructuring</h4>
              <p className="text-xs text-cms-text-main/70 leading-relaxed">
                The corporate perimeter has been fully streamlined prior to completion. All historical related party balances (including the £296,860 group investment loan) have been resolved. This leaves the operating company completely debt free and unencumbered by any historical parent liabilities. This clean standalone balance sheet provides senior lenders with a highly secure credit perimeter and clear asset security.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-cms-black uppercase tracking-wider mb-2">Net cash and working capital at close</h4>
              <p className="text-xs text-cms-text-main/70 leading-relaxed">
                The business operates on an exceptionally strong upfront cash payment model. Players pay for trials in advance, resulting in zero accounts receivable collection risk. The company holds a substantial cash reserve of £409,384 at close. This cash remains within the business to fund the delivery of upcoming summer trials and provide immediate operational liquidity, reflecting a highly efficient and self funding working capital cycle.
              </p>
            </div>
          </div>
        </div>

        {/* Historical financial performance */}
        <div className="py-16 border-b border-black/10 print:py-12 print-page-break">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-4">04 / Historical financials</h2>
          <h3 className="text-3xl font-serif mb-6 leading-tight">Historical performance (FY22 – FY26)</h3>

          <p className="text-sm text-cms-text-main/70 leading-relaxed mb-6">
            UKFT revenue has grown over the last five years due to demand for trials:
            <span className="block mt-2 font-semibold text-cms-black">• 5 year revenue CAGR (adjusted): <strong>35.56%</strong> | • 5 year profit before tax CAGR: <strong>39.26%</strong></span>
          </p>

          <div className="border border-black/10 overflow-hidden rounded bg-cms-grey-light/10 mb-8">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="bg-black text-white uppercase tracking-wider text-[10px]">
                  <th className="p-4">Financial metric</th>
                  <th className="p-4 text-right">FY22</th>
                  <th className="p-4 text-right">FY23</th>
                  <th className="p-4 text-right">FY24</th>
                  <th className="p-4 text-right">FY25</th>
                  <th className="p-4 text-right">FY26</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-cms-black">
                <tr>
                  <td className="p-4 font-semibold">Total income</td>
                  <td className="p-4 text-right">£524,246</td>
                  <td className="p-4 text-right">£790,372</td>
                  <td className="p-4 text-right">£920,204</td>
                  <td className="p-4 text-right">£874,250</td>
                  <td className="p-4 text-right font-bold">£1,070,451</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-cms-text-main/80">Gross profit</td>
                  <td className="p-4 text-right">£364,989</td>
                  <td className="p-4 text-right">£520,904</td>
                  <td className="p-4 text-right">£607,460</td>
                  <td className="p-4 text-right">£536,086</td>
                  <td className="p-4 text-right font-semibold">£667,997</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-cms-text-main/60">GP margin %</td>
                  <td className="p-4 text-right">69.6%</td>
                  <td className="p-4 text-right">65.9%</td>
                  <td className="p-4 text-right">66.0%</td>
                  <td className="p-4 text-right">61.3%</td>
                  <td className="p-4 text-right font-medium">62.4%</td>
                </tr>
                <tr className="bg-cms-grey-light/50 font-bold">
                  <td className="p-4">Adjusted EBITDA</td>
                  <td className="p-4 text-right text-cms-black">£190,180</td>
                  <td className="p-4 text-right text-cms-black">£322,066</td>
                  <td className="p-4 text-right text-cms-black">£389,282</td>
                  <td className="p-4 text-right text-cms-black">£291,819</td>
                  <td className="p-4 text-right text-cms-black">£396,786</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Historical EBITDA adjustments and CAGR growth */}
          <div className="print-avoid-break mt-8 border-t border-black/10 pt-8">
            <h4 className="font-serif text-sm font-bold text-cms-black uppercase tracking-wider mb-2">Historical EBITDA adjustments</h4>
            <p className="text-xs text-cms-text-main/70 leading-relaxed mb-6">
              To showcase the true underlying profitability of UKFT, historical earnings have been adjusted to add back discretionary owner expenses incurred by the retiring founders. These adjustments reflect non recurring costs that will not continue under CMS Holdings management, highlighting the exceptionally strong profit generating power of the core operations.
            </p>
            
            <div className="border border-black/10 overflow-hidden rounded bg-cms-grey-light/30">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="bg-black text-white uppercase tracking-wider text-[10px]">
                    <th className="p-3 w-1/4">Financial year</th>
                    <th className="p-3 w-1/2">Add back items</th>
                    <th className="p-3 text-right">Adjustment amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 text-cms-black">
                  <tr>
                    <td className="p-3 font-semibold">FY24 Adjustments</td>
                    <td className="p-3 text-cms-text-main/70">Dubai expansion setup (£24,852), founder mastermind fees (£4,000), personal family coaching (£2,000)</td>
                    <td className="p-3 text-right font-bold text-cms-black">+£33,747</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">FY25 Adjustments</td>
                    <td className="p-3 text-cms-text-main/70">Founder mastermind training (£4,200) and minor local sports sponsorships</td>
                    <td className="p-3 text-right font-bold text-cms-black">+£8,302</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">FY26 Adjustments</td>
                    <td className="p-3 text-cms-text-main/70">Local team sponsorships (£4,374) and intercompany referral fees</td>
                    <td className="p-3 text-right font-bold text-cms-black">+£13,231</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Growth roadmap */}
        <div className="print-page-break py-16 border-b border-black/10 print:py-12">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-4">05 / Growth roadmap</h2>
          <h3 className="text-3xl font-serif mb-6 leading-tight">Post acquisition growth drivers</h3>
          
          <p className="text-sm text-cms-text-main/70 leading-relaxed mb-8 max-w-3xl">
            EBITDA is projected to increase from £396,786 to £900,000 in year 1 through three core initiatives that leverage our database of 85,000 players and registered scout networks:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="border border-black/5 p-6 bg-cms-grey-light/20 flex flex-col rounded">
              <div className="mb-4 text-cms-taupe-dark">
                <Target className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-lg font-bold mb-2">1. International camps</h4>
              <p className="text-xs text-cms-text-main/70 leading-relaxed flex-grow">
                Host 5 cohorts of 30 players each annually (150 players total) for 2 week residential showcase trials in the UK. Priced at £3,000 average per player, generating £450,000 in revenue against £120,000 direct operating costs (lodging, catering, coaching).
              </p>
              <div className="mt-4 pt-3 border-t border-black/5 flex justify-between items-center text-[10px] font-bold text-cms-black uppercase tracking-wider">
                <span>Revenue: £450k</span>
                <span className="text-emerald-600">EBITDA: +£330k</span>
              </div>
            </div>

            <div className="border border-black/5 p-6 bg-cms-grey-light/20 flex flex-col rounded">
              <div className="mb-4 text-cms-taupe-dark">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-lg font-bold mb-2">2. Co branded club trials</h4>
              <p className="text-xs text-cms-text-main/70 leading-relaxed flex-grow">
                Partner with EFL and National League clubs to host 12 co branded academy trials per year, averaging 120 players per event. Priced at £149 per ticket, generating £214,560. Direct costs include 30% club revenue share and match officials (£104,560 total).
              </p>
              <div className="mt-4 pt-3 border-t border-black/5 flex justify-between items-center text-[10px] font-bold text-cms-black uppercase tracking-wider">
                <span>Revenue: £214k</span>
                <span className="text-emerald-600">EBITDA: +£110k</span>
              </div>
            </div>

            <div className="border border-black/5 p-6 bg-cms-grey-light/20 flex flex-col rounded">
              <div className="mb-4 text-cms-taupe-dark">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-lg font-bold mb-2">3. Digital profiles and video</h4>
              <p className="text-xs text-cms-text-main/70 leading-relaxed flex-grow">
                Record matches using automated Veo cameras and offer players a digital scout profile featuring tagged HD highlight clips for £99. Targeting 40% conversion across 6,000 annual bookings (2,400 purchases), costing £73,000 in editors and hosting.
              </p>
              <div className="mt-4 pt-3 border-t border-black/5 flex justify-between items-center text-[10px] font-bold text-cms-black uppercase tracking-wider">
                <span>Revenue: £237k</span>
                <span className="text-emerald-600">EBITDA: +£164k</span>
              </div>
            </div>
          </div>

          <div className="print-avoid-break bg-cms-grey-light/10 border border-black/10 rounded overflow-hidden max-w-2xl">
            <div className="bg-black text-white p-4 text-[10px] uppercase font-bold tracking-wider">
              EBITDA Bridge Reconciliation
            </div>
            <table className="w-full text-left text-xs font-sans">
              <tbody className="divide-y divide-black/10 text-cms-black">
                <tr>
                  <td className="p-3 font-medium">Base EBITDA (FY26 actual)</td>
                  <td className="p-3 text-right font-semibold">£396,786</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-cms-text-main/70">Initiative 1: International showcase camps</td>
                  <td className="p-3 text-right text-emerald-600 font-semibold">+£330,000</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-cms-text-main/70">Initiative 2: Co branded club trials</td>
                  <td className="p-3 text-right text-emerald-600 font-semibold">+£110,000</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-cms-text-main/70">Initiative 3: Digital profile upsells</td>
                  <td className="p-3 text-right text-emerald-600 font-semibold">+£164,600</td>
                </tr>
                <tr className="bg-cms-grey-light/40 font-bold">
                  <td>Total potential EBITDA potential</td>
                  <td className="p-3 text-right">£1,001,386</td>
                </tr>
                <tr className="bg-black text-white font-bold text-sm">
                  <td className="p-3">Conservative budgeted target</td>
                  <td className="p-3 text-right">£900,000</td>
                </tr>
                <tr className="text-cms-text-main/50 text-[10px] italic">
                  <td className="p-3" colSpan="2">
                    * Incorporates a £101,386 contingency buffer (10% overall slippage) to protect debt service metrics.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Projections and debt service */}
        <div className="py-16 border-b border-black/10 print:py-12 print-page-break">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-4">06 / Projections and debt service</h2>
          <h3 className="text-3xl font-serif mb-6 leading-tight">Year 1 cash flow projections</h3>
          
          <p className="text-sm text-cms-text-main/70 leading-relaxed mb-6">
            Projections assume the £1,130,000 senior bank loan is amortised over 5 years at 9% interest, with a £60,000/year management fee paid to the parent company, CMS Holdings and Partnership Limited (tax deductible).
          </p>

          <div className="print-avoid-break border border-black/10 overflow-hidden rounded bg-cms-grey-light/10 mb-8">
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="bg-black text-white uppercase tracking-wider text-[10px]">
                  <th className="p-4">Cash flow line item</th>
                  <th className="p-4 text-right">Baseline (0% growth)</th>
                  <th className="p-4 text-right">Growth scenario (With initiatives)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/10 text-cms-black">
                <tr className="font-bold bg-cms-grey-light/40">
                  <td className="p-4">Operating EBITDA</td>
                  <td className="p-4 text-right">£396,786</td>
                  <td className="p-4 text-right">£900,000</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-cms-text-main/70">Less: management fee (Carl draw)</td>
                  <td className="p-4 text-right text-red-600">-£60,000</td>
                  <td className="p-4 text-right text-red-600">-£60,000</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-cms-text-main/70">Less: bank loan interest (9%)</td>
                  <td className="p-4 text-right text-red-600">-£101,700</td>
                  <td className="p-4 text-right text-red-600">-£101,700</td>
                </tr>
                <tr className="font-semibold">
                  <td className="p-4">Taxable profit (PBT)</td>
                  <td className="p-4 text-right">£235,086</td>
                  <td className="p-4 text-right">£738,300</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-cms-text-main/70">Less: corporation tax (25%)</td>
                  <td className="p-4 text-right text-red-600">-£58,772</td>
                  <td className="p-4 text-right text-red-600">-£184,575</td>
                </tr>
                <tr className="font-bold bg-cms-grey-light/20">
                  <td className="p-4">Net cash flow (retained)</td>
                  <td className="p-4 text-right">£176,314</td>
                  <td className="p-4 text-right">£553,725</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-cms-text-main/70">Less: bank loan principal (5 year term)</td>
                  <td className="p-4 text-right text-red-600">-£226,000</td>
                  <td className="p-4 text-right text-red-600">-£226,000</td>
                </tr>
                <tr className="font-bold text-sm bg-black text-white">
                  <td className="p-4">Net cash left for seller note</td>
                  <td className="p-4 text-right text-red-300">-£49,686</td>
                  <td className="p-4 text-right">£327,725</td>
                </tr>
                <tr className="text-cms-text-main/60">
                  <td className="p-4">Seller note owed (year 1)</td>
                  <td className="p-4 text-right">-£350,000</td>
                  <td className="p-4 text-right">-£350,000</td>
                </tr>
                <tr className="font-bold bg-cms-grey-light text-cms-black">
                  <td className="p-4">Working capital funding impact</td>
                  <td className="p-4 text-right text-red-600">-£399,686</td>
                  <td className="p-4 text-right text-red-600">-£22,275</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="print-avoid-break bg-cms-grey-light p-6 border-l-2 border-cms-black rounded text-xs text-cms-text-main/80">
            <h4 className="font-bold uppercase tracking-wider mb-2 flex items-center gap-2 text-cms-black">
              <AlertCircle className="w-4 h-4 text-cms-black" /> Working capital funding plan
            </h4>
            <p className="leading-relaxed mb-2">
              Under the baseline scenario, the year 1 and 2 cash shortfall is caused by the £350,000/year seller note combined with the 5 year senior debt service, and is fully covered by:
            </p>
            <ul className="list-disc pl-4 space-y-1 font-medium mb-2">
              <li>The existing cash reserves of the target business (the target holds £409,000 in cash at close).</li>
              <li>A <strong>£300,000 revolving credit facility / sponsor loan</strong> pledged by the equity sponsor to maintain positive liquidity.</li>
            </ul>
            <p className="leading-relaxed">
              Under the growth scenario (with the launch of international camps and digital profiles), the company generates exceptionally strong operating cash flow to service the 5 year senior debt and pay the seller note, maintaining secure cash balances of £387,109 in year 1 and £380,089 in year 2. In both cases, by year 3, the seller note is fully repaid (£0 liability) and the business generates massive free cash flow, with cash reserves growing to £738,324.
            </p>
          </div>

          {/* Three year projections and cash flow outlook */}
          <div className="print-avoid-break mt-12 border-t border-black/10 pt-8">
            <h4 className="font-serif text-sm font-bold text-cms-black uppercase tracking-wider mb-2">Three year cash flow projections</h4>
            <p className="text-xs text-cms-text-main/70 leading-relaxed mb-6">
              The financial performance is projected over three years under both a baseline scenario (flat EBITDA of £396,786) and a growth scenario (EBITDA scaling to £900,000 from year 1). Debt service principal and interest are paid from OpCo cash flows, and the senior debt is fully amortised over a 5 year term.
            </p>

            <div className="border border-black/10 overflow-hidden rounded bg-cms-grey-light/10 max-w-3xl">
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="bg-black text-white uppercase tracking-wider text-[9px]">
                    <th className="p-3 w-1/4">Key metric (3 year outlook)</th>
                    <th className="p-3 text-right w-1/4">Year 1 (Base / Growth)</th>
                    <th className="p-3 text-right w-1/4">Year 2 (Base / Growth)</th>
                    <th className="p-3 text-right w-1/4">Year 3 (Base / Growth)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10 text-cms-black">
                  <tr>
                    <td className="p-3 font-semibold">Operating EBITDA</td>
                    <td className="p-3 text-right">£396,786 / <strong className="text-emerald-700">£900,000</strong></td>
                    <td className="p-3 text-right">£396,786 / <strong className="text-emerald-700">£900,000</strong></td>
                    <td className="p-3 text-right">£396,786 / <strong className="text-emerald-700">£900,000</strong></td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Retained Net Cash Flow</td>
                    <td className="p-3 text-right">£176,314 / <strong className="text-emerald-700">£553,725</strong></td>
                    <td className="p-3 text-right">£191,569 / <strong className="text-emerald-700">£568,980</strong></td>
                    <td className="p-3 text-right">£206,824 / <strong className="text-emerald-700">£584,235</strong></td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Bank Debt Principal Repaid</td>
                    <td className="p-3 text-right">-£226,000 / -£226,000</td>
                    <td className="p-3 text-right">-£226,000 / -£226,000</td>
                    <td className="p-3 text-right">-£226,000 / -£226,000</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Seller Note Paid (VTB)</td>
                    <td className="p-3 text-right">-£350,000 / -£350,000</td>
                    <td className="p-3 text-right">-£350,000 / -£350,000</td>
                    <td className="p-3 text-right">£0 / £0</td>
                  </tr>
                  <tr className="bg-cms-grey-light/50 font-bold">
                    <td className="p-3">Ending Cash Balance</td>
                    <td className="p-3 text-right">£9,698 / <strong className="text-emerald-700">£387,109</strong></td>
                    <td className="p-3 text-right">£49,669* / <strong className="text-emerald-700">£380,089</strong></td>
                    <td className="p-3 text-right">£30,493* / <strong className="text-emerald-700">£738,324</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Risks and mitigations */}
        <div className="print-page-break py-16 print:py-12">
          <h2 className="text-xs tracking-[0.3em] uppercase font-semibold text-cms-taupe-dark mb-4">07 / Risks and mitigations</h2>
          <h3 className="text-3xl font-serif mb-6 leading-tight">Risks and mitigations</h3>
          
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="p-2 bg-cms-grey-light rounded text-cms-black mt-1">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-cms-black mb-1">1. Seasonality and cash burn</h4>
                <p className="text-xs text-cms-text-main/70 leading-relaxed">
                  The business experiences off season months (June, July, November, January) with zero revenue, costing £25k–£32k/month in fixed burn.
                  <span className="block mt-1 font-medium text-cms-black">Mitigation: We maintain a cash reserve account of £150,000 at all times, backed by the sponsor facility, to cover dry periods.</span>
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start border-t border-black/5 pt-6">
              <div className="p-2 bg-cms-grey-light rounded text-cms-black mt-1">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-cms-black mb-1">2. Key personnel (coaching and scout network)</h4>
                <p className="text-xs text-cms-text-main/70 leading-relaxed">
                  Risk of scout relationships or head coaching staff leaving post acquisition.
                  <span className="block mt-1 font-medium text-cms-black">Mitigation: Retiring founders will remain on as consultants for a 6 month transition period. We will introduce a profit share bonus scheme for the head scout and head coach.</span>
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start border-t border-black/5 pt-6">
              <div className="p-2 bg-cms-grey-light rounded text-cms-black mt-1">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-cms-black mb-1">3. FA intermediary regulations</h4>
                <p className="text-xs text-cms-text-main/70 leading-relaxed">
                  Compliance issues regarding player representation and youth scouting.
                  <span className="block mt-1 font-medium text-cms-black">Mitigation: Carl Spiller is compliant with FA intermediary regulations. All player management is processed through registered legal counsel.</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer notice */}
        <div className="mt-20 pt-8 border-t border-black/20 text-center text-[10px] text-cms-text-main/50 uppercase tracking-widest leading-relaxed">
          Confidential document • for use by authorised recipients only
          <span className="block mt-1">© 2026 CMS Holdings and Partnership Limited. All Rights Reserved.</span>
        </div>

              </td>
            </tr>
          </tbody>
          <tfoot className="print-layout-tfoot hidden print:table-footer-group">
            <tr className="print-layout-tr">
              <td className="print-layout-td h-0 print:h-[2cm] border-none p-0"></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default AcquisitionMemorandum;