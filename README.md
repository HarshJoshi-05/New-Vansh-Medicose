## Local development

Start the Next.js development server:

```powershell
npm run dev
```

The site will be available at `http://localhost:3000`.

## ngrok tunnel

Start Next.js and expose it through ngrok:

```powershell
npm run dev:ngrok
```

Open the forwarding URL printed by ngrok. If ngrok reports that authentication is required, add your ngrok authtoken once:

```powershell
ngrok config add-authtoken YOUR_AUTHTOKEN
```
