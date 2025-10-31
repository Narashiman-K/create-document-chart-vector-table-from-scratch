# Nutrient Web SDK - Chart Annotations Demo

A React application demonstrating how to create dynamic chart annotations using Nutrient Web SDK (formerly PSPDFKit). This project showcases programmatic PDF generation with interactive line charts rendered as PDF annotations.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)
- **Nutrient Web SDK License Key** - Contact [Sales@nutrient.io](mailto:Sales@nutrient.io)

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Narashiman-K/create-document-chart-vector-table-from-scratch.git
cd create-document-chart-vector-table-from-scratch
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add your Nutrient license key:

```env
VITE_lkey=YOUR_LICENSE_KEY_HERE
```

Replace `YOUR_LICENSE_KEY_HERE` with your actual Nutrient Web SDK license key.

## Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will open at `http://localhost:5173` (or another port if 5173 is busy).

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Code Quality Tools

This project uses Biome for code formatting and linting:

### Format Code

```bash
npm run format
```

### Lint Code

```bash
npm run lint
```

### Check and Fix Issues

```bash
npm run check
```

## Project Structure

```
nutrient-vite-cdn-general/
├── public/                      # Static assets
├── src/
│   ├── components/
│   │   ├── header.jsx          # Header component
│   │   └── pdf-viewer-component.jsx  # Main PDF viewer with chart
│   ├── app.css                 # Application styles
│   ├── app.jsx                 # Main App component
│   └── main.jsx                # Application entry point
├── .env                        # Environment variables (not in git)
├── .gitignore                  # Git ignore rules
├── biome.json                  # Biome configuration
├── index.html                  # HTML template
├── package.json                # Project dependencies
├── package-lock.json           # Locked dependencies
├── README.md                   # This file
└── vite.config.js             # Vite configuration
```

**Screenshot** : 
<img width="2496" height="1369" alt="Chart_table" src="https://github.com/user-attachments/assets/cd8d256f-3ed8-47a0-ac4a-7f676faa4779" />


## What This Project Does

This application demonstrates the following capabilities:

- **Programmatic PDF Generation**: Creates a blank PDF document dynamically using PDF specification
- **Chart Rendering with Annotations**: Draws a complete line chart using Nutrient Web SDK annotations including:
  - X and Y axes
  - Data points with markers
  - Polyline connecting data points
  - Grid lines
  - Axis labels (Months and Values)
  - Data value labels
- **Custom Toolbar Button**: Adds a custom "Add Page" button to dynamically add new pages to the PDF
- **Annotation Flattening**: Conditionally flattens annotations based on user permissions
- **React Integration**: Built with React 19 and Vite for modern development workflow

## Features

- Interactive line chart with 12 months of data
- Blue polyline with circular data point markers
- Horizontal and vertical grid lines
- Labeled axes
- Custom toolbar functionality
- CDN-based Nutrient Web SDK integration
- No external PDF file required - generates PDF in memory


## Key Components

### PdfViewerComponent

The main component that:
1. Creates a minimal PDF document programmatically
2. Loads it into Nutrient Web SDK
3. Generates chart annotations dynamically
4. Adds custom toolbar buttons
5. Handles user permissions for annotation flattening

### Chart Configuration

The chart displays monthly data with the following configuration:
- **Position**: (100, 150) from top-left
- **Dimensions**: 500x300 points
- **Data**: 16 data points (0-100 range)
- **Labels**: All 12 months
- **Colors**: Blue lines and data points

## Configuration

### Changing Chart Data

Edit the `chartData` object in `pdf-viewer-component.jsx`:

```javascript
const chartData = {
  labels: ["Jan", "Feb", "Mar", ...],
  values: [0, 30, 32, 38, ...]
};
```

### Modifying Chart Appearance

Update the `chartConfig` object:

```javascript
const chartConfig = {
  x: 100,        // X position
  y: 150,        // Y position
  width: 500,    // Chart width
  height: 300,   // Chart height
  pageIndex: 0   // Page number (0-based)
};
```

### User Permissions

The logged-in user is set in the component:

```javascript
const loggedinUser = "Narashiman";
```

When the user is "Narashiman", annotations remain editable. For other users, annotations are automatically flattened.

## Technologies Used

- **React 19.1.0** - UI library
- **Vite 6.3.5** - Build tool and dev server
- **Nutrient Web SDK 1.8.0** (via CDN) - PDF viewer and annotation tools
- **Biome 2.3.2** - Code formatter and linter

## Browser Support

This application works in all modern browsers that support:
- ES6+ JavaScript
- WebAssembly
- Canvas API

Recommended browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Troubleshooting

### License Key Issues

If you see licensing errors:
1. Verify your `.env` file contains the correct license key
2. Ensure the environment variable is named `VITE_lkey`
3. Restart the development server after changing `.env`

### Chart Not Displaying

1. Check browser console for errors
2. Verify Nutrient Web SDK loaded from CDN (check Network tab)
3. Ensure the PDF document loaded successfully

### Build Errors

1. Clear node_modules and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   ```

## License

For licensing information, please contact:
**Email**: [Sales@nutrient.io](mailto:Sales@nutrient.io)
**Website**: [https://www.nutrient.io](https://www.nutrient.io)

## Contributing

This is a demonstration project. For questions or feedback, please contact the author.

## Resources

- [Nutrient Web SDK Documentation](https://www.nutrient.io/guides/web/)
- [Nutrient Web SDK API Reference](https://www.nutrient.io/api/web/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)

## Support

For technical support with Nutrient Web SDK:
- Visit: [https://www.nutrient.io/support](https://www.nutrient.io/support)
- Email: [Sales@nutrient.io](mailto:Sales@nutrient.io)

---
## Author

[**Narashiman K** - LinkedIn Profile](https://www.linkedin.com/in/narashimank/)
