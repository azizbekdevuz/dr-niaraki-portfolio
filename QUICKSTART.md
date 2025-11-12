# Quick Start Guide

## First Time Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXTAUTH_SECRET=your-secret-here-generate-with-openssl-rand-base64-32
NEXTAUTH_URL=http://localhost:3000
MONGO_URI=mongodb://localhost:27017/dr-niaraki-portfolio
```

**Generate NEXTAUTH_SECRET:**
```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

### 3. Start MongoDB

**Option A: Using Docker**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Option B: Using MongoDB Atlas**
- Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Get your connection string
- Update `MONGO_URI` in `.env.local`

### 4. Create Your First Admin User

```bash
npm run create-admin your-email@example.com your-password "Your Name"
```

**Example:**
```bash
npm run create-admin admin@university.edu mySecurePassword123 "Dr. Niaraki"
```

### 5. Start the Development Server

```bash
npm run dev
```

### 6. Log In

1. Open your browser to `http://localhost:3000/admin/login`
2. Enter the email and password you used in step 4
3. Click "Trust This Device" when prompted
4. You're now logged in!

## Next Steps

1. **Upload Your Resume**: Go to `/admin/upload` and upload a DOCX file
2. **View Your Portfolio**: Check out the public site at `http://localhost:3000`
3. **Manage Devices**: View trusted devices at `/admin/devices`

## Troubleshooting

### "MONGO_URI not set" error
- Make sure `.env.local` exists in the root directory
- Check that `MONGO_URI` is set correctly
- Restart your dev server after changing `.env.local`

### "User already exists" error
- The email you're trying to use is already in the database
- Use a different email or delete the existing user from MongoDB

### Can't connect to MongoDB
- Make sure MongoDB is running (check with `docker ps` if using Docker)
- Verify your `MONGO_URI` is correct
- Check firewall settings if using remote MongoDB

### Login not working
- Make sure you created the admin user with the script
- Check that the email/password match exactly
- Clear browser cookies and try again

## Need Help?

Check the main [README.md](./README.md) for detailed documentation.

