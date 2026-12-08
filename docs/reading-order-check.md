# Check what survived when you exported your résumé

The checker reads text you paste, not the original document. Use this worksheet when a PDF or DOCX looks right on screen but you're not sure whether its text comes out in the right order. You can run the [free résumé text checker](https://resumesats.com/free-ats-resume-checker/) or open `index.html` locally.

## 1. Compare the exported text with the editable file

1. Open the exact file you intend to upload. Follow the employer's requested file type.
2. Select and copy the résumé text into a plain-text editor. If you can't select any text, the file may be an image. Export a text-based copy from the editable original if the employer accepts it.
3. Pick two jobs in the export and check the order: role, employer, dates, then the bullets for that role. Check your email address and one item from Skills separately. A good numerical result does not guarantee that a date or a bullet belongs to the right role.

## 2. Isolate one change at a time

Never paste someone else's résumé as a test. If you want to learn what a warning looks like, use this fictional example instead:

```text
Morgan Example
morgan@example.com

Experience
Operations Assistant, Example Warehouse | 2025
- Compared the daily dispatch list with incoming orders and flagged missing records.
- Prepared a weekly spreadsheet summary for the warehouse supervisor.
- Updated handover notes so the next shift could follow up on delayed orders.

Education
Certificate in Business Administration | 2024

Skills
Spreadsheets, dispatch reporting, documentation
```

| Change only this | What to look for |
| --- | --- |
| Rename `Skills` to `Things I know` | Section recognition changes, even though the skill names remain in the text. |
| Insert a literal tab between two words | The readability row flags a possible column or text-separation issue. |
| Leave the text alone, then add `dispatch reporting, SQL` to the optional keywords field | The phrase check finds the first term, not the second. The numeric readiness estimate stays separate. |
| Swap the order of the job title and one experience bullet | The checker may miss a sequence error; a plain-text side-by-side comparison is still necessary. |

## 3. Verify the upload itself

If the application fills fields automatically, compare those fields with your résumé before submitting. Fix misfiled dates or employers in the form. If a simpler export is needed, make the correction in the editable original and check the new file rather than trying to repair copied text alone.

The checks in this project are heuristics for the pasted text. They do not test a particular employer's system or predict a hiring result. See [the repository README](../README.md#what-the-score-means) for the scoring breakdown.
