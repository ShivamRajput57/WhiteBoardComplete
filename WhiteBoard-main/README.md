# WhiteBoard Project

A fully interactive, feature-rich whiteboard application built with React and Vite. This project allows users to draw, create shapes, add text, and manage their drawings with undo/redo functionality. Perfect for sketching, brainstorming, teaching, or any collaborative visual work.

## 🎯 What is this Project?

WhiteBoard is a browser-based drawing application that provides a canvas where users can create various shapes, draw freehand, add text, and erase elements. It's designed to be intuitive and responsive, offering a smooth drawing experience with professional tools similar to popular whiteboard applications.

## ✨ Features & Functionality

### Drawing Tools

-   **Brush Tool**: Freehand drawing with smooth strokes using the perfect-freehand library
-   **Line Tool**: Draw straight lines between two points
-   **Rectangle Tool**: Create rectangular shapes with customizable stroke and fill
-   **Circle Tool**: Draw circular/elliptical shapes
-   **Arrow Tool**: Create directional arrows for annotations and diagrams
-   **Text Tool**: Add text annotations anywhere on the canvas
-   **Eraser Tool**: Remove unwanted elements from the canvas

### Canvas Controls

-   **Undo/Redo**: Step backward and forward through your drawing history
-   **Download**: Export your whiteboard as a JPG image with white background
-   **Visual Feedback**: Active tool highlighting with blue background

### Customization Options (ToolBox)

-   **Stroke Color**: Choose custom colors for shape outlines and brush strokes
-   **Fill Color**: Set fill colors for shapes (rectangle and circle)
-   **Size Adjustment**: Control stroke width and brush thickness

### Technical Features

-   Real-time rendering using HTML5 Canvas
-   Context API for state management
-   Smooth drawing with rough.js library for hand-drawn look
-   Responsive design that works on various screen sizes
-   History management for undo/redo operations

## 📦 Libraries & Dependencies

### Core Dependencies

1. **React (v19.2.0)** & **React-DOM (v19.2.0)**

    - Core library for building the user interface
    - Handles component lifecycle and state management

2. **classnames (v2.5.1)**

    - Utility for conditionally joining CSS class names
    - Used for dynamic styling of active tools

3. **perfect-freehand (v1.2.2)**

    - Creates smooth, pressure-sensitive freehand drawing strokes
    - Provides natural drawing experience for the brush tool

4. **react-icons (v5.5.0)**

    - Icon library providing beautiful SVG icons
    - Used for all toolbar icons (FaUndo, FaRedo, FaPaintBrush, etc.)

5. **roughjs (v4.6.6)**
    - Graphics library for drawing sketchy, hand-drawn-like shapes
    - Renders lines, rectangles, circles, and arrows with natural appearance

### Development Dependencies

-   **Vite (Rolldown)**: Lightning-fast build tool and dev server
-   **ESLint**: Code linting and quality assurance
-   **@vitejs/plugin-react**: Enables React Fast Refresh in Vite

## 🚀 Installation & Setup

### Prerequisites

-   Node.js (v14 or higher)
-   npm or yarn package manager

### Installation Steps

1. **Clone the repository**

    ```bash
    git clone <your-repository-url>
    cd WhiteBoard
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Start the development server**

    ```bash
    npm run dev
    ```

    The application will open at `http://localhost:5173` (or another port if 5173 is busy)

4. **Build for production**

    ```bash
    npm run build
    ```

    Production files will be generated in the `dist` folder

5. **Preview production build**
    ```bash
    npm run preview
    ```

## 🎨 How to Use

### Basic Drawing

1. **Select a Tool**: Click on any tool icon in the toolbar at the top

    - Brush icon for freehand drawing
    - Shape icons for geometric shapes
    - Text icon for adding text
    - Eraser icon for removing elements

2. **Draw on Canvas**:

    - **Brush/Eraser**: Click and drag to draw or erase
    - **Shapes**: Click where you want to start, drag to size, release to finish
    - **Text**: Click where you want text, type in the text box, click outside to finish

3. **Customize Your Drawing**:

    - Open the ToolBox (gear icon) to access customization options
    - Change stroke color for outlines and brush strokes
    - Change fill color for shapes
    - Adjust size for stroke width

4. **Manage Your Work**:
    - Use **Undo** (↶) to remove the last action
    - Use **Redo** (↷) to restore an undone action
    - Click **Download** (⬇) to save your whiteboard as an image

### Tool-Specific Tips

-   **Line & Arrow**: Click start point, then click end point
-   **Rectangle & Circle**: Click-drag from one corner to the opposite corner
-   **Text**: Click to place cursor, type your text, then click outside or press Escape
-   **Brush**: Supports smooth continuous strokes with natural curves
-   **Eraser**: Removes any element you click on

## 📁 Project Structure

```
WhiteBoard/
├── src/
│   ├── Components/
│   │   ├── Board/           # Main canvas component
│   │   ├── ToolBar/         # Top toolbar with tools
│   │   └── ToolBox/         # Customization panel
│   ├── Store/               # Context API for state management
│   ├── Utils/               # Helper functions (math, element creation)
│   ├── Constant.jsx         # Constants (tools, colors, actions)
│   └── App.jsx              # Root component
├── public/                  # Static assets
└── package.json             # Dependencies and scripts
```

## 🛠️ Technology Stack

-   **Framework**: React 19
-   **Build Tool**: Vite (Rolldown)
-   **Drawing**: HTML5 Canvas API
-   **Styling**: CSS Modules
-   **State Management**: React Context API
-   **Graphics**: Rough.js for sketchy rendering
-   **Drawing Engine**: perfect-freehand for smooth strokes

## 📝 Available Scripts

-   `npm run dev` - Start development server
-   `npm run build` - Build for production
-   `npm run preview` - Preview production build
-   `npm run lint` - Run ESLint for code quality

## 🌟 Future Enhancements

Potential features for future versions:

-   Multiple pages/slides support
-   Collaboration features (real-time multi-user editing)
-   More shape options (polygon, star, etc.)
-   Image upload and embedding
-   Grid and snap-to-grid functionality
-   Touch and stylus support optimization

## 📄 License

This project is open source and available for educational and personal use.

---

**Enjoy creating with WhiteBoard! 🎨**
