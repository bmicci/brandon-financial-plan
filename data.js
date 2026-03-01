const MODULES = [
  {
    id:1, name:'Spending Analysis', status:'progress', pct:45,
    desc:'Full 2025 spending breakdown by category — foundation for budget plan',
    docsHave:['AmEx Gold 2025 full-year transactions','AmEx Platinum 2025 full-year transactions','Pay stubs (Feb 2026, Jan 2026)','Year-end pay stubs 2024 & 2025','JPMC W-2 2024 & 2025'],
    docsMissing:['Chase checking statements — all 2025','Chase savings statements — all 2025','All credit card statements — all 2025','Any Mint/YNAB/expense tracking exports'],
    actions:['Upload Chase bank + credit card statements (all 2025)','Run category analysis once full statement set loaded','Identify top 5 spending categories to target for cuts']
  },
  {
    id:2, name:'Subscription Audit', status:'pending', pct:0,
    desc:'Identify and eliminate unnecessary recurring charges — low-hanging fruit for budget reduction',
    docsHave:[],
    docsMissing:['2025 bank & credit card statements (from M1)','Any existing subscription list or tracker'],
    actions:['Complete Module 1 first (needs full statement data)','Run subscription scan across all accounts','Identify cancellations — target $200+/mo in cuts']
  },
  {
    id:3, name:'Tax Prep', status:'progress', pct:30,
    desc:'2025 tax filing + planning for unusual income year (bonus, severance, partial year employment)',
    docsHave:['JPMC W-2 2024','JPMC W-2 2025','Pay stubs 2024–2026','Mortgage statement (1098 needed)'],
    docsMissing:['Form 1098 (mortgage interest statement)','Any 1099s — DIV, INT, NEC, B','Property tax payment receipts 2025','Charitable donation receipts','Severance/separation agreement (when received)','HSA/FSA statements if applicable','2024 prior-year tax return'],
    actions:['Pull Form 1098 from BofA mortgage portal','Confirm filing status — stubs show "Single/MFS" but may be suboptimal','Flag severance tax withholding (29.65% supplemental rate)','Consult CPA before filing — unusual income year with bonus + severance']
  },
  {
    id:4, name:'Debt Inventory & HELOC', status:'progress', pct:70,
    desc:'Full debt consolidation via $190K HELOC at 8.88% — must close before March 19',
    docsHave:['All credit card statements (Feb 2026)','SoFi loan details','LightStream amortization schedule','AmEx Personal Loan statement','BofA mortgage statement','HELOC offer — Loan Depot $190K at 8.88%'],
    docsMissing:['Chase Freedom card statements (promo confirmation)','Virginia FCU loan statement (current balance)','Wells Fargo loan statement (current balance)'],
    actions:['Confirm HELOC closing date with Loan Depot — must be before March 19','Verify Chase Freedom cards are 100% at 0% (no non-promo balance)','Get Virginia FCU + Wells Fargo current balance statements','Call AmEx to confirm Plan It early payoff terms before HELOC draws']
  },
  {
    id:5, name:'401(k) Review', status:'pending', pct:0,
    desc:'Review JPMC 401k balance, vesting, fund allocations, and rollover strategy post-exit',
    docsHave:[],
    docsMissing:['Most recent JPMC 401(k) statement (balance + fund allocations)','Any prior employer 401(k) or IRA statements'],
    actions:['Pull JPMC Retirement Jan 31 2026 statement','Confirm 100% vesting on position elimination (per severance plan)','Decide: rollover to IRA vs. leave in JPMC plan vs. roll to new employer','Review fund allocations — rebalance if needed post-rollover']
  },
  {
    id:6, name:'Property Tax Protest (DCAD)', status:'pending', pct:0,
    desc:'Protest Dallas County Appraisal District valuation to reduce property tax bill',
    docsHave:[],
    docsMissing:['Current DCAD notice of appraised value (dallascad.org)','Original purchase price / closing documents','Any recent independent appraisals','Documentation of property issues (damage, deferred repairs, photos)'],
    actions:['Pull current appraisal value from dallascad.org','File protest online — deadline typically May 15','Gather comparable sales data (Zillow, Redfin) to support lower value','Consider hiring a protest service if savings projected > $500']
  },
  {
    id:7, name:'IRS Balance Resolution', status:'pending', pct:0,
    desc:'Resolve outstanding IRS balance — understand total owed, penalties, and payment options',
    docsHave:[],
    docsMissing:['IRS account transcript (IRS.gov via ID.me)','All IRS CP notices received','Prior year returns 2021, 2022, 2023, 2024','Any existing installment agreement documentation'],
    actions:['Pull IRS account transcript from IRS.gov','Calculate total balance including penalties + interest','Evaluate: installment agreement vs. Offer in Compromise vs. CNC status','Consult tax professional — CPA or Enrolled Agent recommended']
  },
  {
    id:8, name:'Savings & Wealth Plan', status:'pending', pct:0,
    desc:'Build emergency fund, set savings targets, and create wealth-building roadmap post-income-gap',
    docsHave:[],
    docsMissing:['Current savings/checking account balances (screenshots)','Brokerage account statement (if applicable)','401(k) statement (from M5)'],
    actions:['Establish 3-6 month emergency fund target ($25K–$50K based on burn rate)','Open high-yield savings if not already ($5%+ APY)','Define investment allocation strategy once debt is consolidated','Set income replacement timeline — when does new job need to start?']
  },
  {
    id:9, name:'Estate Planning', status:'pending', pct:0,
    desc:'Review and update beneficiaries, will, and key legal documents — especially critical during employment transition',
    docsHave:[],
    docsMissing:['Beneficiary designations — 401k, IRA, life insurance, bank accounts','Property deed(s)','Existing will or trust documents','Life insurance policy documents (coverage, beneficiaries)'],
    actions:['Review and update all beneficiary designations — 401k rollover triggers this','Confirm life insurance coverage options post-JPMC (convert/port by April 19)','Draft or update will — especially if dependents involved','Consider POA and healthcare directive if not in place']
  }
];

// BILLS (March)
const BILLS = [
  {date:'Feb 28',payee:'AmEx Platinum — CONFIRM PAID',amount:501.09,type:'Credit Card',status:'confirm',note:'Both Plan It plans: $230.97 + $270.12'},
  {date:'Feb 28',payee:'Citi Best Buy 4802',amount:50,type:'Credit Card',status:'paid',note:'✅ Autopay paid $50 · $2,230.40 balance remains'},
  {date:'Mar 1',payee:'BofA Mortgage',amount:2486.79,type:'Mortgage',status:'autopay',note:'3.375% fixed · auto-debit confirmed'},
  {date:'Mar 1',payee:'Transfer to Dad (Wells Fargo)',amount:1100,type:'Family',status:'recurring',note:'Monthly Zelle transfer'},
  {date:'Mar 1',payee:'AmEx Personal Loan',amount:407.01,type:'Personal Loan',status:'autopay',note:'7.33% · KEEP (below HELOC rate) · $3,942.57 balance'},
  {date:'Mar 2',payee:'Citizens Pay 6607 — FINAL',amount:769.78,type:'Installment',status:'autopay',note:'✅ FINAL PAYMENT — account closes'},
  {date:'Mar 5',payee:'SoFi Personal Loan',amount:1464.07,type:'Personal Loan',status:'autopay',note:'12.41% · ROLL TO HELOC AT CLOSE'},
  {date:'Mar 5',payee:'PayPal Credit',amount:30,type:'Credit Card',status:'manual',note:'$124.35 balance · promo exp Aug 4 ⚠️'},
  {date:'Mar 6–22',payee:'Chase Cards (3 accounts)',amount:452.77,type:'Credit Card',status:'autopay',note:'CFU $225 (3/6) · Freedom $132 (3/9) · Prime $95.77 (3/22)'},
  {date:'Mar 8',payee:'Nordstrom (Synchrony)',amount:40,type:'Credit Card',status:'manual',note:'Min only — rolling full $653.43 to HELOC at close'},
  {date:'Mar 9',payee:'NFM (Synchrony)',amount:15,type:'Installment',status:'autopay',note:'$191.10 balance remaining'},
  {date:'Mar 10',payee:'AmEx Gold — Adjusted Balance',amount:2112.43,type:'Credit Card',status:'confirm',note:'Clears revolving · minimize new Gold charges until HELOC'},
  {date:'Mar 10',payee:'Apple Card (GS Bank)',amount:104.54,type:'Credit Card',status:'autopay',note:'Feb autopay confirmed · March will vary'},
  {date:'Mar 14',payee:'Citi Diamond Preferred',amount:124,type:'Credit Card',status:'autopay',note:'0% BT promo · confirmed thru Jun 18 2027 ✅'},
  {date:'Mar 20',payee:'LightStream Loan',amount:577.47,type:'Personal Loan',status:'autopay',note:'5.87% · KEEP — well below HELOC rate'},
  {date:'Mar 21',payee:'Virginia FCU Loan (via Dad)',amount:350,type:'Loan',status:'recurring',note:'9.25% · ROLL TO HELOC AT CLOSE'},
];

// DEBTS
const DEBTS = [
  {name:'SoFi Personal Loan',balance:56958.92,rate:12.41,min:1464.07,decision:'roll',category:'Personal Loan'},
  {name:'LightStream Loan',balance:44018.42,rate:5.87,min:577.47,decision:'keep',category:'Personal Loan'},
  {name:'Chase Freedom Unlimited (7117)',balance:22531,rate:0,min:225,decision:'promo',category:'Credit Card'},
  {name:'Chase Freedom (9313)',balance:13269,rate:0,min:132,decision:'promo',category:'Credit Card'},
  {name:'Citi Diamond Preferred',balance:12366,rate:0,min:124,decision:'promo',category:'Credit Card'},
  {name:'Wells Fargo Loan (via Dad)',balance:21420,rate:12.49,min:1100,decision:'roll',category:'Personal Loan'},
  {name:'Virginia FCU Loan (via Dad)',balance:18600,rate:9.25,min:350,decision:'roll',category:'Personal Loan'},
  {name:'AmEx Platinum — Old Plan It®',balance:2252.41,rate:15.5,min:230.97,decision:'roll',category:'Credit Card'},
  {name:'AmEx Platinum — New Plan It®',balance:2835.58,rate:15.5,min:270.12,decision:'roll',category:'Credit Card'},
  {name:'AmEx Platinum — Revolving',balance:513.11,rate:27.49,min:null,decision:'roll',category:'Credit Card'},
  {name:'AmEx Gold — Plan It®',balance:1776.88,rate:15.5,min:182.18,decision:'roll',category:'Credit Card'},
  {name:'AmEx Personal Loan',balance:3942.57,rate:7.33,min:407.01,decision:'keep',category:'Personal Loan'},
  {name:'Nordstrom (Synchrony)',balance:653.43,rate:29.4,min:40,decision:'roll',category:'Credit Card'},
  {name:'Citi Best Buy 4802',balance:2230.40,rate:0,min:50,decision:'promo',category:'Credit Card'},
  {name:'Chase Prime Visa',balance:627.73,rate:0,min:95.77,decision:'promo',category:'Credit Card'},
  {name:'PayPal Credit',balance:124.35,rate:0,min:30,decision:'promo',category:'Credit Card'},
  {name:'BofA Mortgage',balance:498903.37,rate:3.375,min:2486.79,decision:'keep',category:'Mortgage'},
];

// PROMO DEADLINES
const PROMOS = [
  {name:'Citizens Pay 6607',balance:0,expires:'2026-03-02',risk:0,acct:'Citizens Pay',note:'✅ Final payment made Mar 2. Account closing.'},
  {name:'Citi Best Buy — Promo 1',balance:1312.44,expires:'2026-06-27',risk:338.99,acct:'Citi Best Buy 4802',note:'Pay from HELOC or cash before Jun 27'},
  {name:'Chase Freedom Unlim — BT1',balance:8500,expires:'2026-07-09',risk:null,acct:'Chase Freedom Unlim (7117)',note:'⚠️ Largest single promo — plan HELOC draw now'},
  {name:'PayPal Credit promo',balance:124.35,expires:'2026-08-04',risk:null,acct:'PayPal',note:'Small — pay from cash. Deferred int applies retroactively.'},
  {name:'Chase Freedom — BT1',balance:7500,expires:'2026-08-12',risk:null,acct:'Chase Freedom (9313)',note:'Pay from HELOC before Aug 12'},
  {name:'Chase Freedom Unlim — BT2',balance:2600,expires:'2026-09-09',risk:null,acct:'Chase Freedom Unlim (7117)',note:'Pay from HELOC'},
  {name:'Chase Freedom — BT2',balance:2600,expires:'2026-09-12',risk:null,acct:'Chase Freedom (9313)',note:'Pay from HELOC'},
  {name:'Chase Freedom Unlim — BT3',balance:7000,expires:'2026-10-09',risk:null,acct:'Chase Freedom Unlim (7117)',note:'Pay from HELOC'},
  {name:'Chase Freedom Unlim — BT4',balance:1032.25,expires:'2026-12-09',risk:null,acct:'Chase Freedom Unlim (7117)',note:'Pay from HELOC'},
  {name:'Chase Freedom — BT3',balance:1064.51,expires:'2026-12-12',risk:null,acct:'Chase Freedom (9313)',note:'Pay from HELOC'},
  {name:'Citi Best Buy — Promo 2',balance:917.96,expires:'2026-12-27',risk:196.33,acct:'Citi Best Buy 4802',note:'Pay $918 from HELOC or cash before Dec 27'},
  {name:'Citi Diamond Preferred BT',balance:12366,expires:'2027-06-18',risk:null,acct:'Citi Diamond',note:'✅ Confirmed — lowest urgency. Pay from HELOC by Jun 2027.'},
];

// HELOC ACCOUNTS
const HELOC_ACCOUNTS = [
  {name:'SoFi Personal Loan',balance:56958.92,rate:12.41,moNow:589.05,decision:'roll'},
  {name:'Wells Fargo/Dad',balance:21420,rate:12.49,moNow:222.95,decision:'roll'},
  {name:'Virginia FCU/Dad',balance:18600,rate:9.25,moNow:143.38,decision:'roll'},
  {name:'AmEx Platinum Revolving',balance:513.11,rate:27.49,moNow:11.76,decision:'roll'},
  {name:'AmEx Platinum Old Plan It®',balance:2252.41,rate:15.5,moNow:29.09,decision:'roll'},
  {name:'AmEx Platinum New Plan It®',balance:2835.58,rate:15.5,moNow:36.59,decision:'roll'},
  {name:'AmEx Gold Plan It®',balance:1776.88,rate:15.5,moNow:22.95,decision:'roll'},
  {name:'Nordstrom',balance:653.43,rate:29.4,moNow:16.01,decision:'roll'},
  {name:'LightStream',balance:44018.42,rate:5.87,moNow:577.47,decision:'keep'},
  {name:'AmEx Personal Loan',balance:3942.57,rate:7.33,moNow:407.01,decision:'keep'},
  {name:'Chase BT balances (0% promo)',balance:35925.48,rate:0,moNow:0,decision:'promo'},
  {name:'Citi Diamond (0% thru Jun 27)',balance:12366,rate:0,moNow:0,decision:'promo'},
  {name:'Citi Best Buy promos',balance:2230.40,rate:0,moNow:0,decision:'promo'},
  {name:'PayPal Credit (0% promo)',balance:124.35,rate:0,moNow:0,decision:'promo'},
];

// DEADLINE TABLE
const DEADLINES = [
  {date:'Mar 2, 2026',event:'Citizens Pay — FINAL payment',amount:769.78,risk:'✅ Done'},
  {date:'Mar 15, 2026',event:'March 15 Paycheck',amount:4652,risk:'➕ Income'},
  {date:'Mar 19, 2026',event:'⚠️ Last day at JPMC / HELOC must close',amount:null,risk:'🚨 Critical'},
  {date:'Mar 31, 2026',event:'Partial paycheck (Mar 16–19) + healthcare ends',amount:1598,risk:'➕ + ⚠️'},
  {date:'Apr 19, 2026',event:'Life insurance convert/port DEADLINE',amount:null,risk:'🚨 Hard deadline'},
  {date:'May 30, 2026',event:'COBRA election window closes (60 days from Mar 31)',amount:null,risk:'⚠️ Deadline'},
  {date:'Jun 27, 2026',event:'Best Buy Promo 1 expires — $1,312 at risk',amount:1312,risk:'⚠️ $339 def. int.'},
  {date:'Jul 9, 2026',event:'Chase Freedom Unlim BT1 expires — $8,500',amount:8500,risk:'⚠️ Largest promo'},
  {date:'Aug 12, 2026',event:'Chase Freedom BT1 expires — $7,500',amount:7500,risk:'⚠️ Pay from HELOC'},
  {date:'Jun 18, 2027',event:'Citi Diamond BT promo expires',amount:12366,risk:'✅ Low urgency'},
];

