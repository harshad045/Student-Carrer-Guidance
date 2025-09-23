# Student Guidance App - Frontend

React-based frontend application for the Student Guidance App, providing an intuitive user interface for students to explore courses, manage their profiles, and receive personalized recommendations.

## 🚀 Quick Start

### Prerequisites
- Node.js 16 or higher
- npm or yarn package manager

### Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

   Application will start on `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js
│   ├── ProtectedRoute.js
│   └── ...
├── pages/              # Page components
│   ├── Home.js
│   ├── Login.js
│   ├── Register.js
│   ├── Dashboard.js
│   ├── Courses.js
│   ├── CourseDetails.js
│   └── Profile.js
├── contexts/           # React contexts
│   └── AuthContext.js
├── services/           # API services
│   └── api.js
├── App.js             # Main app component
├── index.js           # Entry point
└── index.css          # Global styles
```

## 🎨 UI Components

### Layout Components
- **Navbar** - Navigation bar with user menu
- **ProtectedRoute** - Route protection wrapper
- **LoadingSpinner** - Loading state component

### Page Components
- **Home** - Landing page with features and CTA
- **Login** - User authentication
- **Register** - User registration
- **Dashboard** - Student dashboard with recommendations
- **Courses** - Course listing and search
- **CourseDetails** - Detailed course information
- **Profile** - User profile management

## 🎯 Features

### Authentication
- User registration and login
- JWT token management
- Protected routes
- Automatic token refresh

### Course Management
- Browse all available courses
- Advanced search and filtering
- Course categorization (Government/Private/Online)
- Detailed course information
- Fee structure display

### User Profile
- Personal information management
- Academic details (Class 12 marks, board)
- Interests and career goals
- Preferred study locations
- Budget preferences

### Dashboard
- Personalized course recommendations
- Quick action buttons
- Profile completion status
- Recent activity

## 🛠️ Technologies Used

### Core
- **React 18** - UI framework
- **React Router 6** - Client-side routing
- **React Query 3** - Data fetching and caching
- **React Hook Form 7** - Form management

### Styling
- **Tailwind CSS 3** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Custom CSS** - Additional styling

### HTTP Client
- **Axios** - HTTP client for API calls
- **Request/Response interceptors** - Token management

### Notifications
- **React Hot Toast** - Toast notifications

## 🔧 Configuration

### Environment Variables
Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:8080/api
```

### API Configuration
Update `src/services/api.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
```

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- Touch-friendly interface
- Collapsible navigation
- Optimized forms
- Swipe gestures

## 🎨 Design System

### Colors
```css
Primary: #3b82f6 (Blue)
Secondary: #64748b (Slate)
Success: #10b981 (Emerald)
Warning: #f59e0b (Amber)
Error: #ef4444 (Red)
```

### Typography
- **Font Family**: Inter, system-ui, sans-serif
- **Headings**: Font weights 600-800
- **Body**: Font weight 400-500

### Components
- **Buttons**: Primary, secondary, outline variants
- **Forms**: Consistent input styling
- **Cards**: Elevated containers with shadows
- **Modals**: Overlay dialogs

## 🔐 Security

### Authentication Flow
1. User logs in with credentials
2. Backend returns JWT token
3. Token stored in localStorage
4. Token included in API requests
5. Automatic logout on token expiry

### Protected Routes
- Dashboard requires authentication
- Profile management requires authentication
- Course details require authentication
- Public routes: Home, Login, Register, Courses

## 📊 State Management

### React Context
- **AuthContext** - User authentication state
- Global user information
- Login/logout functionality

### React Query
- **Server state management**
- **Automatic caching**
- **Background refetching**
- **Optimistic updates**

## 🧪 Testing

### Test Setup
```bash
npm test
```

### Test Coverage
- Component rendering tests
- User interaction tests
- API integration tests
- Authentication flow tests

## 🚀 Performance

### Optimization Techniques
- **Code splitting** - Lazy loading of routes
- **Memoization** - React.memo for components
- **Image optimization** - WebP format support
- **Bundle analysis** - Webpack bundle analyzer

### Caching Strategy
- **API responses** - React Query caching
- **Static assets** - Browser caching
- **User data** - Context state

## 📦 Dependencies

### Core Dependencies
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.8.1",
  "react-query": "^3.39.3",
  "react-hook-form": "^7.43.5"
}
```

### UI Dependencies
```json
{
  "tailwindcss": "^3.2.7",
  "lucide-react": "^0.263.1",
  "react-hot-toast": "^2.4.0"
}
```

### Development Dependencies
```json
{
  "react-scripts": "5.0.1",
  "@testing-library/react": "^13.3.0",
  "@testing-library/jest-dom": "^5.16.4"
}
```

## 🔧 Development

### Code Style
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Conventional commits** - Commit message format

### Git Workflow
1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request
5. Code review
6. Merge to main

## 🚀 Deployment

### Build Process
```bash
npm run build
```

### Static Hosting
- **Netlify** - Recommended for static hosting
- **Vercel** - Alternative hosting option
- **AWS S3** - Cloud storage option

### Environment Setup
- **Development** - Local development server
- **Staging** - Pre-production testing
- **Production** - Live application

## 📈 Analytics

### User Tracking
- Page views and navigation
- User interactions
- Form submissions
- Error tracking

### Performance Monitoring
- Page load times
- API response times
- User experience metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
