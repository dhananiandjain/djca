/*
 * ============ BLOG ============
 * Naya article daalne ke liye niche POSTS list mein sabse upar ek naya { ... }, block jodiye.
 *   slug    : article ka chhota English naam, sirf small letters aur "-" (jaise "gst-on-rent")
 *             Ye link banta hai: post.html?p=gst-on-rent
 *   date    : "YYYY-MM-DD"
 *   author  : jaise "CA. Kaushal Dhanani"
 *   summary : 1-2 line jo blog list mein dikhegi
 *   body    : poora article, ` ` (backtick) ke andar. Paragraph ke liye <p>...</p>,
 *             heading ke liye <h2>...</h2>, list ke liye <ul><li>...</li></ul>
 */
var POSTS = [
    {
        slug: "gstr-9-gstr-9c-fy-2025-26",
        title: "GSTR-9 and GSTR-9C for FY 2025-26: Who Must File by 31 December 2026",
        date: "2026-12-25",
        author: "CA. Kaushal Dhanani",
        category: "GST",
        summary: "Turnover limits for GSTR-9 and GSTR-9C, the late fee, what changed this year, and a checklist before you file. Also the last date for a pending FY 2022-23 return.",
        body: `
<p>The GST annual return for FY 2025-26 (April 2025 to March 2026) is due on <strong>31 December 2026</strong>. The same date applies to GSTR-9 and GSTR-9C. As on 25 December 2026, we have not found any notification extending it.</p>

<h2>Do you need to file?</h2>
<table>
<tr><th>Aggregate turnover in FY 2025-26</th><th>GSTR-9 (annual return)</th><th>GSTR-9C (reconciliation statement)</th></tr>
<tr><td>Up to &#8377;2 crore</td><td>Not required (exempt)</td><td>Not required</td></tr>
<tr><td>Above &#8377;2 crore, up to &#8377;5 crore</td><td>Required</td><td>Not required</td></tr>
<tr><td>Above &#8377;5 crore</td><td>Required</td><td>Required</td></tr>
</table>
<p>At exactly &#8377;2 crore you are still exempt, and at exactly &#8377;5 crore GSTR-9C is not needed. Gujarat and Maharashtra have issued the same &#8377;2 crore exemption under their state GST laws.</p>
<p>Two points are often missed:</p>
<ul>
<li><strong>Turnover is counted on your PAN, for all of India.</strong> It includes taxable and exempt sales, exports, and goods sent to your own branch in another state. It does not include GST, or purchases on which you pay tax under reverse charge.</li>
<li><strong>The return is filed for each GSTIN.</strong> If you have one GSTIN in Gujarat and one in Maharashtra with sales of &#8377;1.5 crore each, your turnover is &#8377;3 crore, so both must file.</li>
</ul>
<p>Composition taxpayers file GSTR-4 instead. Input Service Distributors, casual and non-resident taxable persons, and those registered only to deduct or collect tax at source do not file GSTR-9.</p>

<h2>FY 2022-23 still pending? 31 December 2026 is the last day</h2>
<p>An annual return cannot be filed once three years have passed from its due date. The return for FY 2022-23 was due on 31 December 2023, so that window closes on the same day. If it is pending, file it first.</p>

<h2>Late fee after 31 December</h2>
<table>
<tr><th>Aggregate turnover</th><th>Late fee per day (CGST + SGST)</th><th>Maximum (share of turnover in the state)</th></tr>
<tr><td>Up to &#8377;5 crore</td><td>&#8377;50</td><td>0.04%</td></tr>
<tr><td>Above &#8377;5 crore, up to &#8377;20 crore</td><td>&#8377;100</td><td>0.04%</td></tr>
<tr><td>Above &#8377;20 crore</td><td>&#8377;200</td><td>0.50%</td></tr>
</table>
<p>The lower rates for turnover up to &#8377;20 crore apply in both Gujarat and Maharashtra.</p>
<p><strong>Example:</strong> a business with turnover of &#8377;12 crore files both forms on 31 January 2027, 31 days late. The late fee is 31 &times; &#8377;100 = &#8377;3,100 for that GSTIN.</p>
<p>If GSTR-9C applies to you, filing GSTR-9 alone does not stop the late fee. It runs until both forms are filed.</p>

<h2>What to watch this year</h2>
<ul>
<li><strong>File all monthly or quarterly returns first.</strong> The annual return opens on the portal only after every GSTR-1 and GSTR-3B for FY 2025-26 is filed.</li>
<li><strong>Missed input tax credit cannot be claimed now.</strong> The last date for credit on FY 2025-26 invoices was 30 November 2026. GSTR-9 is not a way to claim it.</li>
<li><strong>Last year's credit goes in its own row.</strong> Credit of FY 2024-25 taken during FY 2025-26 is shown in Table 6A1, so that it does not mix with this year's credit. Credit of FY 2025-26 taken in your April to October 2026 returns, filed by 30 November 2026, goes in Tables 8C and 13.</li>
<li><strong>GST rates changed on 22 September 2025,</strong> in the middle of the year. Check that sales before and after that date carry the right rate, and that the HSN summary of sales (Table 17) shows both.</li>
<li><strong>HSN codes:</strong> Table 17 needs 6 digits if turnover is above &#8377;5 crore. Up to &#8377;5 crore, 4 digits for sales to registered buyers (B2B).</li>
<li><strong>Some tables are optional.</strong> You may leave out Tables 5H to 5K, 15, 16 and 18 (HSN of purchases). Table 7 (credit reversed, reason by reason), Tables 12 and 13, and Table 17 must be filled where they apply.</li>
</ul>

<h2>Check these before you file</h2>
<ol>
<li>Sales in your books match GSTR-1 and GSTR-3B, after credit notes, debit notes and amendments.</li>
<li>Input tax credit in your books matches GSTR-3B and GSTR-2B, and blocked credit has not been claimed.</li>
<li>Credit is reversed where suppliers were not paid within 180 days, or where it relates to exempt sales.</li>
<li>Tax under reverse charge is paid, for example on transport (GTA) or legal services where it applies.</li>
<li>For GSTR-9C, the audited accounts are ready and turnover is split correctly between GSTINs.</li>
</ol>
<p><strong>GSTR-9 cannot be revised after filing.</strong> If you find that tax was paid short, pay it with interest through Form DRC-03. Keep your working papers, because they are usually the first thing asked for in a scrutiny.</p>

<h2>Common questions</h2>
<h3>Is a CA certificate compulsory for GSTR-9C?</h3>
<p>No. It is certified by the taxpayer. The figures must still come from the audited accounts.</p>
<h3>One GSTIN had no sales. Do I still file for it?</h3>
<p>Yes, if your total turnover on the same PAN is above &#8377;2 crore.</p>
<h3>My registration was cancelled during the year. Is the return needed?</h3>
<p>Yes, for the period it was active, unless your turnover is within the &#8377;2 crore limit.</p>

<p><em>Based on sections 2(6), 16(4), 44 and 47(2) of the CGST Act, 2017, rule 80 of the CGST Rules, 2017, Notifications No. 07/2023, 13/2025, 15/2025 and 05/2026-Central Tax, the matching Gujarat and Maharashtra notifications No. 07/2023 and 15/2025-State Tax, and Circular No. 246/03/2025-GST. Position as on 25 December 2026.</em></p>
`
    },
    {
        slug: "fast-ds-2026-foreign-assets-disclosure",
        title: "FAST-DS 2026: Who Should Disclose Foreign Assets by 31 January 2027",
        date: "2026-12-25",
        author: "CA. Karan Jain",
        category: "Income Tax",
        summary: "Missed reporting a foreign bank account, shares or ESOPs in your return? Who can use FAST-DS 2026, what it costs, when you may not need it, and the dates.",
        body: `
<p>If you are resident and ordinarily resident in India and hold a bank account, shares, ESOPs / RSUs, mutual funds or property outside India, your income tax return must report them in the foreign assets schedule (Schedule FA). Many people miss this, often without knowing the rule. The Foreign Assets of Small Taxpayers Disclosure Scheme, 2026 (FAST-DS 2026) is a one-time chance to correct it.</p>
<p><strong>The last date to file the declaration (Form 1) is now 31 January 2027.</strong> It was 31 December 2026, and has been extended by CBDT Notification No. 169/2026 dated 30 December 2026.</p>

<h2>Two categories, two very different costs</h2>
<table>
<tr><th></th><th>Category 1: tax was not paid</th><th>Category 2: only reporting was missed</th></tr>
<tr><td><strong>Covers</strong></td><td>Foreign income not offered to tax in India, or a foreign asset whose source is not explained</td><td>A foreign asset bought from income already taxed in India, or from foreign income earned while you were a non-resident, but not reported in the return</td></tr>
<tr><td><strong>Limit</strong></td><td>Assets and income together up to &#8377;1 crore</td><td>Assets together up to &#8377;5 crore</td></tr>
<tr><td><strong>You pay</strong></td><td>30% tax plus an equal amount, so 60% in all</td><td>One flat fee of &#8377;1 lakh, not &#8377;1 lakh for each asset</td></tr>
</table>
<p>If the total is above the limit, the scheme is not available for that category. Assets are valued as on 31 March 2026.</p>

<h2>Example</h2>
<p>Mr. A bought foreign shares from salary already taxed in India but never reported them. They are worth &#8377;40 lakh on 31 March 2026. He also received foreign dividends of &#8377;4 lakh and did not offer them to tax.</p>
<ul>
<li>Shares (Category 2): flat fee of &#8377;1,00,000</li>
<li>Dividends (Category 1): 60% of &#8377;4 lakh = &#8377;2,40,000</li>
<li>Total: &#8377;3,40,000. Both can go in the same Form 1.</li>
</ul>

<h2>When you may not need the scheme</h2>
<ul>
<li><strong>Small bank accounts:</strong> if the total balance in all your foreign bank accounts never went above &#8377;20 lakh during the year, and the money came from disclosed sources, the November 2026 FAQs say no declaration is needed. This does not cover unexplained deposits.</li>
<li><strong>Recently returned NRIs:</strong> if your account was funded from income earned abroad while you were a non-resident, and the only miss is in your return for FY 2025-26, you can revise that return by 31 March 2027 instead. Report the asset in Schedule FA and offer the interest to tax.</li>
<li><strong>Already reported:</strong> assets and income correctly shown in your returns need not be declared again.</li>
</ul>

<h2>Who cannot use it</h2>
<ul>
<li>Where the asset or income is linked to proceeds of crime under pending money-laundering proceedings</li>
<li>For any year in which the Black Money Act assessment is already completed</li>
</ul>

<h2>What you get, and what you risk</h2>
<p>After a valid declaration and full payment, there is no further tax, penalty or prosecution under the Black Money Act for what you declared, and it is not added to your income again. Anything you leave out is not protected.</p>
<p>Outside the scheme, not reporting a foreign asset can lead to a penalty of &#8377;10 lakh. Undisclosed foreign income or assets can attract 30% tax and a penalty of three times that tax.</p>

<h2>Dates to remember</h2>
<table>
<tr><th>Step</th><th>Time limit</th><th>If you file on 31 January 2027</th></tr>
<tr><td>Form 1: your declaration</td><td>31 January 2027</td><td>31 January 2027</td></tr>
<tr><td>Form 2: department's order with the amount</td><td>1 month from the end of the month of Form 1</td><td>By 28 February 2027</td></tr>
<tr><td>Payment</td><td>2 months from the end of the month of Form 2</td><td>By 30 April 2027</td></tr>
<tr><td>Late payment, with 1% interest a month</td><td>2 more months</td><td>By 30 June 2027, after which the benefit is lost</td></tr>
</table>
<p>The last column assumes that Form 2 is issued in February 2027. After paying, report the payment in Form 3. The department then issues a certificate in Form 4.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Using the closing balance of a bank account.</strong> The scheme generally adds up all deposits since the account was opened, leaving out money withdrawn and put back.</li>
<li><strong>Leaving out an asset.</strong> You can file Form 1 again only until Form 2 is issued.</li>
<li><strong>Choosing Category 2 for mixed money.</strong> An asset bought partly from untaxed income cannot use the &#8377;1 lakh route.</li>
<li><strong>Expecting a refund.</strong> The amount paid is not refundable, and foreign tax credit cannot be claimed against it.</li>
</ul>

<h2>Keep these ready</h2>
<ul>
<li>Foreign bank statements from the date of opening</li>
<li>Demat, ESOP / RSU and mutual fund statements, with purchase dates and cost</li>
<li>Value of each asset as on 31 March 2026, and a valuation report for property, jewellery or unlisted shares where valuation is done</li>
<li>Your past income tax returns, passport and travel dates to work out residential status</li>
<li>Proof of the source of money, such as salary slips and tax returns</li>
</ul>

<p><em>Based on Chapter IV of the Finance Act, 2026, CBDT Notifications No. 114/2026 dated 14 August 2026 and No. 169/2026 dated 30 December 2026, and the Income Tax Department's FAQs, including the supplementary FAQs of 20 November 2026. Updated on 31 December 2026.</em></p>
`
    },
    {
        slug: "gst-registration-documents",
        title: "New GST Registration: Documents You Should Keep Ready",
        date: "2026-12-21",
        author: "CA. Kaushal Dhanani",
        category: "GST",
        summary: "A practical checklist of documents for proprietors, partnership firms, LLPs and companies applying for a new GST registration.",
        body: `
<p>Most delays in a new GST registration happen because a document is missing or does not match. Keeping the right documents ready before applying saves time and reduces the chance of a query from the department.</p>

<h2>When is GST registration required?</h2>
<p>Registration is generally required when the aggregate turnover crosses the threshold limit applicable to your state and type of supply, or in specific cases such as inter-state taxable supply of goods, e-commerce sellers and persons liable under reverse charge. Each case should be checked on its own facts.</p>

<h2>Common documents for all applicants</h2>
<ul>
    <li>PAN of the business (or of the proprietor)</li>
    <li>Aadhaar of the proprietor / partners / directors / authorised signatory (with mobile number linked for OTP)</li>
    <li>Passport size photograph of the proprietor / partners / directors</li>
    <li>Proof of principal place of business: electricity bill, property tax receipt or municipal document</li>
    <li>If the premises is rented: rent or leave &amp; licence agreement along with the owner's ownership proof; if it is owned by a relative: consent letter with ownership proof</li>
    <li>Bank details: cancelled cheque, or first page of passbook / bank statement</li>
</ul>

<h2>Additional documents by type of business</h2>
<table>
    <tr><th>Business type</th><th>Additional documents</th></tr>
    <tr><td>Partnership firm</td><td>Partnership deed, PAN of firm, letter of authority for the authorised partner</td></tr>
    <tr><td>LLP</td><td>Certificate of incorporation, LLP agreement, board / partners' resolution for authorised signatory</td></tr>
    <tr><td>Company</td><td>Certificate of incorporation, MOA &amp; AOA, board resolution for authorised signatory</td></tr>
</table>

<h2>Practical tips</h2>
<ul>
    <li>The name and address on the electricity bill / agreement should match what you enter in the application.</li>
    <li>Keep a clear photograph of the premises with the name board, as physical verification may be done.</li>
    <li>Aadhaar authentication of the promoters speeds up the approval.</li>
</ul>

<p>You can download our <a href="forms/gst-registration-checklist.html">GST registration documents checklist</a> and share it with your team.</p>
`
    },
    {
        slug: "itr-documents-checklist",
        title: "Documents to Keep Ready for Filing Your Income Tax Return",
        date: "2026-12-18",
        author: "CA. Karan Jain",
        category: "Income Tax",
        summary: "Salary, house property, capital gains, business income and deductions: what to collect before you file your ITR.",
        body: `
<p>Filing an Income Tax Return is much easier when all the documents are collected in one place. Below is a general list for individuals and HUFs. Not every item applies to everyone.</p>

<h2>Basic details</h2>
<ul>
    <li>PAN and Aadhaar (linked with each other)</li>
    <li>Login details of the income tax portal, or permission to access it</li>
    <li>Bank account details of all accounts held during the year</li>
</ul>

<h2>Income documents</h2>
<ul>
    <li><strong>Salary:</strong> Form 16 from the employer, salary slips if there was a job change</li>
    <li><strong>House property:</strong> rent received details, municipal tax paid, home loan interest certificate</li>
    <li><strong>Capital gains:</strong> broker's capital gain statement for shares and mutual funds; sale deed and purchase deed for property</li>
    <li><strong>Business / profession:</strong> books of accounts, bank statements, GST returns</li>
    <li><strong>Other income:</strong> interest certificates from banks and post office, dividend details</li>
</ul>

<h2>Tax paid and deductions</h2>
<ul>
    <li>Annual Information Statement (AIS) and Form 26AS, to match TDS and income</li>
    <li>Advance tax and self-assessment tax challans</li>
    <li>Proofs of eligible deductions, where the chosen tax regime allows them (for example life insurance, PPF, ELSS, health insurance, donations)</li>
</ul>

<h2>Why match with AIS?</h2>
<p>The department already receives information about your interest, dividends, share transactions and high-value transactions. If the return does not match the AIS, you may get a notice. Checking the AIS before filing avoids this.</p>

<p>You can download our <a href="forms/itr-checklist.html">ITR documents checklist</a> to tick off each item.</p>
`
    }
];
