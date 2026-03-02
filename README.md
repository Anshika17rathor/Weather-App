# Animated Weather Dashboard

A modern, responsive weather dashboard built with React.js, featuring smooth GSAP animations and real-time weather data from OpenWeather API.

## Features

- 🌤️ Real-time weather data for any city
- 🎨 Smooth GSAP animations and transitions
- 🌙 Dark/Light theme toggle with animated transitions
- 📱 Fully responsive design
- 🔍 City search with autocomplete suggestions
- 💨 Detailed weather information (temperature, humidity, wind, pressure, visibility)
- ⚡ Loading animations and error handling
- 🎯 Scroll-triggered animations using GSAP ScrollTrigger

## Tech Stack

- **React.js** - Frontend framework with hooks
- **GSAP** - Animation library with ScrollTrigger
- **Axios** - HTTP client for API calls
- **Lucide React** - Modern icon library
- **CSS3** - Custom properties and modern styling

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get OpenWeather API Key

1. Visit [OpenWeather API](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key

### 3. Configure API Key

Open `src/services/weatherAPI.js` and replace `your_openweather_api_key_here` with your actual API key.
The project already includes the sample key you provided (`29fc268406ed1f7691255bfdbe6d68f1`),
but you can override it by setting `REACT_APP_WEATHER_API_KEY` in a `.env` file if preferred.

```javascript
// example (if not using env var):
const API_KEY = '29fc268406ed1f7691255bfdbe6d68f1';
```

### 4. Start Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── ThemeToggle.js      # Animated theme switcher
│   ├── SearchBar.js        # City search with animations
│   ├── WeatherCard.js      # Main weather display
│   └── ErrorDisplay.js     # Error handling component
├── hooks/
│   └── useTheme.js         # Theme management hook
├── services/
│   └── weatherAPI.js       # Axios API configuration
├── styles/
│   └── globals.css         # Global styles and themes
├── App.js                  # Main application component
└── index.js               # React DOM entry point
```

## Key Features Explained

### GSAP Animations

- **Entrance Animations**: Components animate in with scale, rotation, and opacity effects
- **Hover Effects**: Interactive hover animations on cards and buttons
- **Loading States**: Smooth loading spinners and state transitions
- **Scroll Triggers**: Elements animate based on scroll position
- **Theme Transitions**: Smooth color and theme switching animations

### Responsive Design

- Mobile-first approach with CSS Grid and Flexbox
- Adaptive typography using `clamp()` for fluid scaling
- Touch-friendly interface elements
- Optimized for all screen sizes

### Performance Optimizations

- Lazy loading of weather data
- Debounced search input
- Efficient re-renders with React hooks
- Optimized GSAP animations with proper cleanup

## API Integration

The app uses OpenWeather API endpoints:

- **Current Weather**: `/weather` - Real-time weather data
- **5-Day Forecast**: `/forecast` - Extended weather predictions

### Error Handling

- Network timeout handling (10s)
- Invalid city name detection
- API rate limit management
- User-friendly error messages

## Customization

### Adding New Weather Parameters

1. Update the API service in `weatherAPI.js`
2. Modify the `WeatherCard` component to display new data
3. Add appropriate icons from Lucide React

### Styling Customization

- Modify CSS custom properties in `globals.css`
- Update gradient colors and animations
- Customize glass morphism effects

### Animation Customization

- Adjust GSAP timelines in component files
- Modify easing functions and durations
- Add new ScrollTrigger animations

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## Performance Tips

1. **API Key Security**: Never expose API keys in production
2. **Caching**: Implement localStorage caching for recent searches
3. **Image Optimization**: Use WebP format for weather icons
4. **Bundle Size**: Consider code splitting for larger applications

## Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

For production deployment, use environment variables:

```bash
REACT_APP_WEATHER_API_KEY=your_api_key_here
```

Then update `weatherAPI.js`:

```javascript
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for your portfolio or commercial applications.

---

**Portfolio Quality**: This project demonstrates modern React development practices, advanced CSS techniques, smooth animations, and professional code organization suitable for frontend developer roles.