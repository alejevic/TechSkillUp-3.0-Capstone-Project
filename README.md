# Student Academic Tracker

A comprehensive, responsive academic portal for Nigerian students to manage their academic progress, courses, assignments, and transcripts.

## Features

✅ **Student Profile Management**
- Edit personal information (name, matric number, department, level)
- Upload and manage profile picture
- Store contact information (email, phone)

✅ **Dashboard**
- Real-time GPA/CGPA calculation (5.0 scale)
- Course count and total units tracking
- Academic standing classification
- Recent courses and assignments overview

✅ **Course Manager**
- Add, edit, and delete courses
- Track grades (A-F) with point values
- Store lecturer and tutor information
- Organize by semester

✅ **Assignment Tracker**
- Record assignments with scores and feedback
- Track due dates and submission dates
- Calculate assignment percentages
- Store lecturer feedback

✅ **Academic Transcript**
- View complete academic record
- Export transcript as JSON file
- Professional transcript format
- Academic summary statistics

✅ **Additional Features**
- Dark/Light theme toggle
- Responsive design (mobile, tablet, desktop)
- Data persistence using localStorage
- Professional UI with smooth animations
- Nigerian academic standards compliance

## Project Structure

```
student-portal-project/
├── index.html           # Main HTML file
├── css/
│   └── styles.css       # All CSS styles
├── js/
│   └── app.js           # All JavaScript functionality
├── images/              # Image assets folder
└── README.md            # This file
```

## How to Use

### 1. Extract the ZIP file
Unzip the downloaded file to your desired location.

### 2. Open in Browser
- Simply double-click `index.html` to open in your default browser
- Or right-click → Open with → Choose your preferred browser

### 3. Start Using
- The portal loads with default student data
- All data is saved automatically to your browser's localStorage
- Your data persists even after closing the browser

## Getting Started

### Edit Your Profile
1. Click "Profile" in the sidebar
2. Update your personal information
3. Click "Change Photo" to add your profile picture
4. Click "Save Changes"

### Add Courses
1. Go to "Courses" section
2. Fill in course details (code, title, units, grade, etc.)
3. Click "Add Course"
4. View all your courses in the courses grid

### Track Assignments
1. Navigate to "Assignments"
2. Select a course from the dropdown
3. Enter assignment details and score
4. Click "Record Assignment"
5. View all assignments in the list

### View Transcript
1. Click "Transcript" in the sidebar
2. Review your academic summary
3. See all courses in the table
4. Click "Export as JSON" to download your transcript

## Nigerian Academic Standards

This portal follows Nigerian university standards:

- **GPA Scale**: 0.0 to 5.0
- **Grade Points**:
  - A = 5.0
  - B = 4.0
  - C = 3.0
  - D = 2.0
  - E = 1.0
  - F = 0.0

- **Classification System**:
  - First Class: GPA ≥ 4.5
  - Second Class Upper: GPA ≥ 3.5
  - Second Class Lower: GPA ≥ 2.4
  - Third Class: GPA ≥ 1.5
  - Pass: GPA < 1.5

## Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript enabled

## Data Storage

All data is stored locally in your browser using localStorage:
- Student profile information
- Courses and grades
- Assignments and results
- Theme preference

**Note**: Data is stored locally and not synced to any server. Clearing browser data will delete all stored information.

## Customization

### Change Default Student Name
Edit `js/app.js` and modify the profile object:
```javascript
let profile = JSON.parse(localStorage.getItem('profile')) || {
    name: 'Your Name Here',
    // ... other fields
};
```

### Modify Colors
Edit `css/styles.css` and update the CSS variables in `:root`:
```css
:root {
    --primary: #1e3a8a;
    --accent: #f59e0b;
    /* ... other colors */
}
```

## Features Breakdown

### Dashboard
- Displays key academic metrics
- Shows recent courses and assignments
- Quick access to all sections

### Profile Section
- Manage personal information
- Upload profile picture
- Edit contact details

### Courses
- Complete course management
- Grade tracking
- Lecturer/tutor information
- Semester organization

### Assignments
- Track assignment submissions
- Record scores and feedback
- Calculate percentages
- Monitor due dates

### Transcript
- Official academic record
- Export functionality
- Professional formatting
- Complete academic summary

## Tips for Best Experience

1. **Use Chrome/Firefox** for best compatibility
2. **Enable JavaScript** in your browser
3. **Bookmark the page** for quick access
4. **Export your transcript** regularly for backup
5. **Update profile picture** with a clear photo

## Troubleshooting

### Data Not Saving?
- Check if localStorage is enabled in your browser
- Try clearing browser cache and reloading
- Ensure JavaScript is enabled

### Styling Issues?
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Ensure all CSS file is properly loaded

### Profile Picture Not Loading?
- Use a valid image URL
- Check internet connection
- Try a different image URL

## Support

For issues or suggestions:
1. Check the README file
2. Verify all files are in correct folders
3. Ensure browser compatibility
4. Try clearing cache and reloading

## License

This project is open source and free to use for educational purposes.

## Version

**Version**: 1.0.0
**Last Updated**: June 2026

---

**Happy Learning! 📚**
