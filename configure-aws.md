Good news: `aws --version` works, so the CLI is ready. You're now at the prompt asking for your Access Key ID. Press **Ctrl+C** to cancel for now, then get your keys from the AWS Console.

**Step 1: Sign in to AWS**

Go to https://console.aws.amazon.com and sign in. If you don't have an account yet, create one first (it requires a card, but the CDK tutorial costs almost nothing).

**Step 2: Open IAM**

In the search bar at the top, type **IAM** and open it.

**Step 3: Create a user (recommended over using your root account)**

1. In the left menu click **Users**, then **Create user**.
2. Name it something like `cdk-user` and click **Next**.
3. Choose **Attach policies directly**.
4. Check **AdministratorAccess** (fine for learning and this tutorial).
5. Click **Next**, then **Create user**.

**Step 4: Create the access key**

1. Click your new user's name in the list.
2. Open the **Security credentials** tab.
3. Scroll to **Access keys** and click **Create access key**.
4. Choose **Command Line Interface (CLI)**, tick the confirmation box, and click **Next**.
5. Click **Create access key**.

You'll now see the **Access key ID** and the **Secret access key**. The secret is shown only once, so copy both now or click **Download .csv file**.

**Step 5: Enter them in PowerShell**

Run `aws configure` again and fill in:

- **AWS Access Key ID:** paste the access key ID
- **AWS Secret Access Key:** paste the secret key (it won't show as you paste, which is normal)
- **Default region name:** `us-east-1` (or the region you want to use)
- **Default output format:** `json`

**Step 6: Test it**

```
aws sts get-caller-identity --query "Account" --output text
```
If it prints a 12-digit number, you're done. That number is your account ID for Step 2 of the tutorial.

**Important:**
- Never share the secret key with anyone, and never post it in chat or on GitHub.
- When you finish learning, you can delete the access key from the same Security credentials page.

