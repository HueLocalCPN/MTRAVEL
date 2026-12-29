M TRAVEL VIETNAM LOCAL — GOOGLE APPS SCRIPT / BOOKING SETUP

1) Apps Script source
- Deploy ONLY the contents of backend/Code.gs.
- Do NOT paste both Code.gs files into one Apps Script project. The root Code.gs is marked LEGACY.
- This backend opens the supplied spreadsheet explicitly by ID, so it works whether the Apps Script project is bound or standalone.

2) Deploy the Web App
- Deploy > New deployment > Web app.
- Execute as: Me.
- Who has access: Anyone.
- Authorize the requested Google permissions.
- Copy the Web app URL ending in /exec into API_URL in config.js.
- When updating an existing deployment, edit it and select a new version. If you create a new deployment, update API_URL with its new /exec URL.

3) Test the connection
- Open the /exec URL in a browser. It should return JSON with ok:true, service:MTRAVEL, spreadsheetConnected:true.
- If it returns ok:false, check that the account deploying the Web App has Editor access to the supplied spreadsheet.
- A GET health check only verifies the backend can access the spreadsheet; submit one test booking through the website to verify that a row is written to the Don tab.

4) Test a real booking
- Open the live GitHub Pages website, select a future date, fill the required details and submit once.
- Confirm that a new row appears in the Don tab and the website shows the booking code.
- Delete the test row after confirming, if appropriate.

5) Admin
- For admin.html, set a strong ADMIN_KEY (at least 12 characters) in Apps Script > Project Settings > Script Properties.
- Set OWNER_EMAIL in backend/Code.gs if an email alert for new orders is required.

Security
- Do not publish the Google Sheet. Keep it private and grant Editor access only to the account that runs the script.
- Do not share ADMIN_KEY or customer booking data publicly.
