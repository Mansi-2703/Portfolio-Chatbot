## Mansi Portfolio Chatbot – Setup Guide

This guide explains how to set up:

- **AWS Lambda** (Python) as the fulfillment backend  
- **Amazon Lex V2** bot with intents and example utterances  
- **Kommunicate** web widget connected to the Lex bot  
- How it all ties into the **portfolio website**.

---

### 1. AWS Lambda Setup

**1.1. Create the Lambda function**

- Go to **AWS Console → Lambda → Create function**.
- Choose **Author from scratch**.
- Name: `mansi-portfolio-lex-fulfillment` (or anything you like).
- Runtime: **Python 3.x** (e.g. 3.10).
- Create the function.

**1.2. Add the code**

- In the Lambda code editor, replace the default code with the contents of `lambdaScript.txt`.
- File name in Lambda: `lambda_function.py`.
- Handler: `lambda_function.lambda_handler`.
- Click **Deploy**.

**1.3. Basic permissions**

- Lambda only needs **CloudWatch Logs** permissions for this simple use case.
- Make sure the Lambda execution role has:
  - `logs:CreateLogGroup`
  - `logs:CreateLogStream`
  - `logs:PutLogEvents`

---

### 2. Amazon Lex V2 Bot Setup

This Lambda expects Lex V2 style events (`sessionState`, `intent`, etc.).

**2.1. Create the Lex bot**

- Go to **Amazon Lex → Bots → Create bot**.
- Bot type: **Custom bot** (Lex V2).
- Name: `MansiPortfolioBot`.
- Language: e.g. **English (US)**.
- IAM role: let Lex create a new one or pick an existing Lex role.
- Create the bot.

**2.2. Add intents**

Create these intents so they match the intent names used in `lambdaScript.txt`:

- `GetGreetings`
- `GetIntroduction`
- `GetEducation`
- `GetSkills`
- `GetExperience`
- `GetProjects`
- `GetAchievements`
- `GetCertifications`
- `GetContact`

For each intent:

1. Go to **Intents → Add intent → Add blank intent**.  
2. Set the **Intent name** exactly (e.g. `GetSkills`).  
3. Add **Sample utterances** (examples below).  
4. No slots are required for this simple Q&A bot.  

**2.3. Example utterances for each intent**

You can copy some of these into Lex:

- **GetGreetings**
  - `hi`
  - `hello`
  - `hey there`
  - `hi mansi`
  - `hey assistant`

- **GetIntroduction**
  - `who is mansi`
  - `tell me about mansi`
  - `give me a short intro`
  - `introduce mansi more`
  - `who are you`

- **GetEducation**
  - `tell me about her education`
  - `what is her degree`
  - `where does mansi study`
  - `what college is she in`
  - `what is her cgpa`

- **GetSkills**
  - `what skills does she have`
  - `tell me her technical skills`
  - `what programming languages does she know`
  - `what are her soft skills`
  - `show me her tech stack`

- **GetExperience**
  - `tell me about her experience`
  - `what internships has she done`
  - `where has mansi worked`
  - `show her work experience`
  - `does she have any internship`

- **GetProjects**
  - `show me her projects`
  - `what projects has she done`
  - `tell me about the binance bot`
  - `what is the eira project`
  - `tell me about the exoplanet classifier`

- **GetAchievements**
  - `what are her achievements`
  - `any awards or recognitions`
  - `tell me about nasa space apps`
  - `show her key achievements`

- **GetCertifications**
  - `does she have any certifications`
  - `tell me about her certifications`
  - `any nptel course`
  - `what certification does she have`

- **GetContact**
  - `how can I contact mansi`
  - `share her contact details`
  - `give me her email`
  - `share her linkedin`
  - `what is her github`

You can add more phrases later; Lex will generalize from these.

**2.4. Connect Lambda as the fulfillment**

For each intent:

1. Open the intent (e.g. `GetSkills`).
2. Scroll to **Fulfillment**.
3. Choose **AWS Lambda function**. 
4. Select `mansi-portfolio-lex-fulfillment`.
5. Save the intent.

Then:

- Click **Build** to build the bot.
- After building, open **Test** (the Lex test console) and try some utterances like:
  - `hi`
  - `tell me about her projects`
  - `how can I contact mansi`

You should see the responses defined in `lambdaScript.txt`.

---

### 3. Kommunicate Integration

The portfolio site already includes the Kommunicate widget snippet

**3.1. Configure Lex inside Kommunicate**

1. Sign in to **Kommunicate** dashboard.
2. Go to **Bot Integrations** (or similar section).
3. Choose **Amazon Lex**.
4. Provide:
   - **Bot name**: `MansiPortfolioBot` (Lex bot name).
   - **Bot alias / version** (as configured in Lex).
   - **Region** where Lex is deployed.
   - Any required IAM credentials / keys (as prompted by Kommunicate).
5. Save the integration.

Kommunicate will now forward user messages from the website widget to the Lex bot, which in turn calls your Lambda function and sends back the responses.

**3.2. Embed the widget in the portfolio**

- Make sure the `<script>` snippet (above) is placed **near the end of `index.html`**, just before `</body>`.
- Use a local web server (not `file://`) to see real-time updates.

Example (already implemented in `index.html`):

```html
<script src="./script.js"></script>
<!-- Kommunicate snippet comes after your own scripts -->
<script type="text/javascript">
  /* ...Kommunicate code... */
</script>
```

---

### 4. Local Testing of the Website

From the project folder:

```bash
cd "D:\projects\AI Chatbot\portfolio"
python -m http.server 8000
```

Then open:

- `http://localhost:8000/index.html`

The Kommunicate chat widget should appear, and messages will go to your Lex bot (assuming the Kommunicate–Lex integration and Lex bot deployment are correctly configured).

---

### 5. Quick Flow Overview

1. **User** opens portfolio → sees Kommunicate chat widget.
2. User types: `tell me about her projects`.
3. **Kommunicate** sends the text to the **Lex** bot.
4. Lex matches the **intent** (`GetProjects`) using your **utterances**.
5. Lex calls the **Lambda** function (`mansi-portfolio-lex-fulfillment`).
6. Lambda returns a message based on the intent (from `lambdaScript.txt`).
7. Lex sends the message back to **Kommunicate**.
8. Kommunicate displays the answer in the website chat widget.

