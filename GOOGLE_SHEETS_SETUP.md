# Connecting RSVP Form to Google Sheets

Your RSVP form is already wired to send submissions (`Name`, `Attending`, `Guests`, `Blessing`, `Submitted At`) to a Google Sheet via a free Google Apps Script Web App.

## Setup Steps (Takes ~2 minutes)

1. **Create a Google Sheet**
   - Go to [sheets.new](https://sheets.new) to create a new Google Sheet.
   - In Row 1, add these column headers:
     `Timestamp` | `Name` | `Attending` | `Guests` | `Blessing`

2. **Add the Apps Script**
   - In your Google Sheet, click **Extensions → Apps Script**.
   - Delete any existing code and paste this:

   ```javascript
   function doPost(e) {
     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     var data = JSON.parse(e.postData.contents);
     sheet.appendRow([
       data.submittedAt || new Date().toISOString(),
       data.name || "",
       data.attending || "",
       data.guests || "",
       data.blessing || ""
     ]);
     return ContentService
       .createTextOutput(JSON.stringify({ status: "ok" }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```

3. **Deploy as a Web App**
   - Click **Deploy → New deployment**.
   - Click the gear icon next to **Select type** and choose **Web app**.
   - Set **Execute as**: `Me`.
   - Set **Who has access**: `Anyone`.
   - Click **Deploy**, authorize the script when prompted, and copy the **Web app URL**.

4. **Paste the URL into `src/config.ts`**
   - Open `src/config.ts` and replace:
     ```ts
     googleSheetWebAppUrl: null as string | null,
     ```
     with:
     ```ts
     googleSheetWebAppUrl: "YOUR_WEB_APP_URL_HERE",
     ```
   - Commit and push to GitHub — GitHub Actions will automatically rebuild and publish your updated site!
