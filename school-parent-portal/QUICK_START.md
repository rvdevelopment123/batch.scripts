# Quick Start Guide - School Parent Portal

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
cd school-parent-portal
npm install
```

### Step 2: Run the Application
```bash
# Option 1: Using Ionic CLI (recommended)
ionic serve

# Option 2: Using npm
npm start
```

The app will open in your browser at `http://localhost:8100`

### Step 3: Login
Use these demo credentials:
- **Email**: `parent@school.com`
- **Password**: `password`

## 📱 Features You Can Explore

### 1. Dashboard (Home Tab)
- View student information
- Check attendance percentage
- See pending fees
- Quick access to all features

### 2. Attendance Tab
- Monthly attendance summary
- Calendar view with color-coded days
- Attendance statistics

### 3. Grades Tab
- Subject-wise grades
- Teacher information
- Performance averages

### 4. Assignments Tab
- Pending assignments
- Submission status
- Due dates

### 5. More Tab
- Fee payment details
- School announcements
- Messages from teachers
- Event calendar
- Student profile
- Logout

## 🔧 Project Structure

```
school-parent-portal/
├── src/app/
│   ├── pages/          # All application pages
│   ├── services/       # Business logic & API calls
│   ├── models/         # TypeScript interfaces
│   └── guards/         # Route protection
├── package.json        # Dependencies
└── README.md          # Full documentation
```

## 📦 Key Technologies

- **Ionic 7**: Mobile UI framework
- **Angular 17**: Frontend framework
- **TypeScript**: Programming language
- **Capacitor 5**: Native mobile runtime
- **RxJS**: Reactive programming

## 🎨 Customization

### Change Theme Colors
Edit `src/theme/variables.css`:
```css
:root {
  --ion-color-primary: #3880ff;  /* Change this */
  --ion-color-secondary: #3dc2ff;
  /* ... more colors */
}
```

### Modify Mock Data
Edit service files in `src/app/services/`:
- `auth.service.ts` - Login credentials
- `student.service.ts` - Student data
- `attendance.service.ts` - Attendance records
- etc.

## 🔌 Connect to Real API

1. Update API URL in `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://your-api.com/api/v1'
};
```

2. Modify services to use HttpClient instead of mock data

3. Implement proper authentication token handling

## 📱 Build for Mobile

### iOS
```bash
ionic cap add ios
ionic cap sync
ionic cap open ios
```

### Android
```bash
ionic cap add android
ionic cap sync
ionic cap open android
```

## 🐛 Troubleshooting

**Port already in use?**
```bash
ionic serve --port 8101
```

**Module not found?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Ionic CLI not installed?**
```bash
npm install -g @ionic/cli
```

## 📚 Learn More

- Full documentation: `PROJECT_DOCUMENTATION.md`
- Ionic Docs: https://ionicframework.com/docs
- Angular Docs: https://angular.io/docs

## 🎯 Next Steps

1. ✅ Explore all features in the app
2. ✅ Review the code structure
3. ✅ Customize the theme and branding
4. ✅ Connect to your backend API
5. ✅ Add your own features
6. ✅ Build and deploy to app stores

## 💡 Tips

- Use Chrome DevTools for mobile device simulation
- Check the browser console for any errors
- All data is currently mocked - perfect for testing!
- The app uses standalone components (Angular 17 feature)

## 🤝 Need Help?

- Check `PROJECT_DOCUMENTATION.md` for detailed information
- Review the code comments in service files
- Ionic Community: https://forum.ionicframework.com/

---

**Happy Coding! 🎉**
