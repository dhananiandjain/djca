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
