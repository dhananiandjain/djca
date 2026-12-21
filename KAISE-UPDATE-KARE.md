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

**Due date jodna:** `DUE_DATES` list mein ek line jodiye:

```js
    { date: "2027-02-11", law: "GST", item: "GSTR-1 (Monthly)", period: "January 2027" },
```

Purani tareekh wali lines apne aap grey ho jaati hain. Unhe kabhi bhi hata sakte hain.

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
