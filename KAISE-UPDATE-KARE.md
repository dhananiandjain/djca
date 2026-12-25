# Website par Update, Blog aur Download kaise daalein

Sab kuch GitHub website se seedha ho sakta hai. Kuch install karne ki zaroorat nahi hai.
GitHub par file kholiye, pencil (✏️ Edit) button dabaiye, badlav kijiye, aur niche **Commit changes** dabaiye.
1-2 minute mein website par dikh jayega.

| Kya daalna hai | Kaunsi file badalni hai |
|---|---|
| Naya update / news | `data/updates.js` (upar wali `UPDATES` list) |
| Due date calendar | `data/updates.js` (niche wali `DUE_DATES` list) |
| Naya download / form | `downloads` folder mein file upload + `data/downloads.js` |
| Naya blog article | `data/blog.js` |

---

## 1. Naya Update daalna

`data/updates.js` kholiye. `var UPDATES = [` ke turant niche yeh block copy karke paste kijiye aur badal dijiye:

```js
    {
        date: "2027-01-05",
        category: "GST",
        title: "Yahan update ki heading",
        text: "Yahan 1-2 line ka detail.",
        link: ""
    },
```

- `date` hamesha `"YYYY-MM-DD"` format mein ho.
- Category ka naam same rakhiye (jaise "GST", "Income Tax", "TDS", "ROC / MCA", "Firm News"), isi se filter buttons bante hain.
- Homepage ki scrolling bar mein latest 5 updates apne aap aa jayenge.
- 15 din tak "NEW" tag apne aap lagega.

**Due dates ab apne aap bante hain** (GST, TDS / TCS, Income Tax, ROC, FEMA, PF / ESIC).
Government date extend kare to woh bhi har 3 ghante mein apne aap check hokar badal jaati hai.
`DUE_DATES` list mein sirf tab line jodiye jab koi extension apne aap na aaye, galat ho (`lock: true` ke saath sahi date), ya koi one-time date ho.
Wahi law, item aur period likhiye jo website par dikhta hai, aur nayi date:

```js
    { date: "2027-01-31", law: "GST", item: "GSTR-9 / GSTR-9C (Annual Return)", period: "FY 2025-26" },
```

**Official news apne aap aati hai** (GST, Income Tax, TDS, ROC / MCA, RBI, FEMA, SEBI): har 3 ghante.
Blog mein har hafte "Weekly Regulatory Update" bhi apne aap banta hai. Poori jaankari: `README-UPDATES.md`.

## 2. Naya Download daalna

1. GitHub par `downloads` folder kholiye → **Add file → Upload files** → apni PDF / Word / Excel upload kijiye.
   File ke naam mein space ki jagah `-` rakhiye (jaise `partnership-deed-checklist.pdf`).
2. `data/downloads.js` kholiye aur list mein yeh block jodiye:

```js
    {
        category: "Income Tax",
        title: "Form ka naam",
        description: "1 line mein yeh form kis kaam ka hai.",
        file: "downloads/partnership-deed-checklist.pdf",
        type: "PDF",
        date: "2027-01-05"
    },
```

## 3. Naya Blog Article daalna

`data/blog.js` kholiye. `var POSTS = [` ke turant niche yeh block jodiye:

```js
    {
        slug: "gst-on-rent",
        title: "Article ki heading",
        date: "2027-01-05",
        author: "CA. Kaushal Dhanani",
        category: "GST",
        summary: "Blog list mein dikhne wali 1-2 line.",
        body: `
<p>Pehla paragraph.</p>

<h2>Chhoti heading</h2>
<p>Doosra paragraph.</p>

<ul>
    <li>Point 1</li>
    <li>Point 2</li>
</ul>
`
    },
```

- `slug` sirf small English letters aur `-` mein ho, aur har article ka alag ho.
- Article `body` mein backtick `` ` `` ke andar likhiye. Article ke text mein backtick mat daaliye.

## Dhyan rakhne wali baatein

- Har block ke end mein `},` (comma) zaroor ho. Comma chhoot gaya to us page par kuch nahi dikhega.
  Aisa ho to GitHub par file ka **History** dekhkar pichla version wapas laa sakte hain.
- Quote `"` ke andar text mein `"` mat likhiye. Zaroorat ho to `'` use kijiye.
- ICAI ke niyam ke hisaab se updates aur blog jaankari dene ke liye hon, services ka prachar (advertisement) na karein.
