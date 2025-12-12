# Deployment Guide for Vercel

## Prerequisites

1. A GitHub account
2. A Vercel account (free tier works)

**Note**: This is a frontend-only application - no API keys or backend configuration needed!

## Step-by-Step Deployment

### 1. Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: crAIsis care prototype"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings

### 3. Deploy

1. Click **Deploy**
2. Wait for the build to complete (usually 1-2 minutes)
3. Your app will be live at `https://your-project-name.vercel.app`

## Post-Deployment Checklist

- [ ] Test the chat interface
- [ ] Verify mock AI responses are working
- [ ] Test crisis detection flow
- [ ] Check mobile responsiveness
- [ ] Verify all support resources are displayed correctly

## Cost Considerations

- **Vercel**: Free tier includes generous limits for Next.js apps
- **No API costs**: This is a frontend-only application with mock responses - completely free to run!

## Troubleshooting

### Build Failures
- Check that all dependencies are in `package.json`
- Verify Node.js version compatibility (Vercel uses Node 18+ by default)
- Review build logs in Vercel dashboard

### Runtime Errors
- Check browser console for client-side errors
- Verify all components are loading correctly
- Test with different message types to ensure mock responses work

## Security Notes

- No sensitive data or API keys needed
- All processing happens client-side
- Perfect for public demos and presentations

