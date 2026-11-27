# ROEYA Technical Quiz

A live quiz and a personality test for the ROEYA medical team.

- **Player page:** `index.html`. Trainees scan the QR code, write their name and answer on their phone.
- **Presenter page:** `host.html`. You sign in with Google, show the QR code, run the questions, see live results and download Excel.
- **Personality test:** `test.html`. A 4-letter type (E/I, S/N, T/F, J/P) from 32 quick either/or choices. Results go only to the admin and download as Excel.

## Run a quiz

1. Open `host.html` on your laptop and sign in with Google.
2. Enter the unlock phrase for the question bank.
3. Click **Start new quiz**. Show the screen with the QR code.
4. When everyone has joined, click **Start quiz** (or press Space).
5. After the last question, click **Download Excel**.

## Data

Answers and results are stored in Firebase Realtime Database. Only the admin account can read them.
The question bank (`bank.enc.json`) is encrypted, so the answers are not visible on this site.
