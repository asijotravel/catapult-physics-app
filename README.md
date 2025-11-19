# Catapult Physics - STEM Learning App

A single-page React + TypeScript web application for experimenting with catapult physics. Learners can adjust angle, force, and projectile mass to see how these parameters affect the distance traveled.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎮 Features

- **Angle Control**: Adjust launch angle from 10° to 80° in 5° increments
- **Force Control**: Adjust launch force from 1 to 10
- **Mass Selection**: Choose between Light, Medium, and Heavy projectiles
- **Prediction System**: Predict which distance band will be hit before firing
- **Visual Simulation**: 2D SVG animation showing projectile trajectory
- **Distance Bands**: Four zones (Near, Medium, Far, Overshoot) for target practice
- **Feedback Panel**: Shows shot results, prediction accuracy, and shot history

## 📁 Project Structure

```
src/
├── components/
│   ├── ControlPanel.tsx          # All control inputs
│   ├── ControlPanel.css
│   ├── SimulationArea.tsx        # SVG visualization
│   ├── SimulationArea.css
│   ├── FeedbackPanel.tsx         # Results display
│   └── FeedbackPanel.css
├── utils/
│   └── physics.ts                # Physics calculations
├── types.ts                      # TypeScript type definitions
├── App.tsx                       # Main app component
├── App.css                       # Global styles
└── main.tsx                      # Entry point
```

## 🧮 Physics Model

The simulation uses a simplified physics model:

- **Range Formula**: Based on projectile motion with simplified drag
- **Mass Effect**: Heavier projectiles travel less distance for the same force
- **Angle Effect**: Optimal angle is around 45°, with range decreasing at extremes
- **Force Effect**: Higher force increases range proportionally

The physics is intentionally simplified for educational purposes - it's consistent and intuitive rather than physically accurate.

## 🎯 Usage

1. **Adjust Settings**:
   - Use Angle +/- buttons to set launch angle
   - Use Force +/- buttons to set launch force
   - Click on Light/Medium/Heavy to select projectile mass

2. **Make a Prediction** (optional):
   - Click on one of the distance band buttons (Near, Medium, Far, Overshoot)

3. **Fire**:
   - Click the FIRE button
   - Watch the projectile animate along its trajectory
   - See which distance band was hit

4. **Review Results**:
   - Check the feedback panel for shot details
   - See if your prediction was correct
   - Review shot history

## 📱 Responsive Design

The app is designed to work on:
- Desktop (mouse input)
- Tablets (touch input)
- Mobile devices (touch input)

All interactive elements have touch-friendly sizes (minimum 44px height on touch devices).

## 🛠️ Technology Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **SVG** for 2D graphics
- **CSS** for styling (no external CSS frameworks)

## 📝 Development Notes

- All state is managed with React hooks (useState, useEffect, useCallback)
- Animation uses `requestAnimationFrame` for smooth 60fps updates
- Physics calculations are in `utils/physics.ts` and can be easily adjusted
- Components are functional and use TypeScript for type safety

## 🔧 Customization

### Adjusting Physics

Edit `src/utils/physics.ts`:
- `MAX_RANGE`: Maximum possible range
- `computeRange()`: Modify the physics formula
- `getBandForRange()`: Adjust band boundaries

### Styling

All styles are in component-specific CSS files:
- `App.css`: Global styles and layout
- Component CSS files: Component-specific styles

### Adding Features

The codebase is structured to be easily extensible:
- Add new controls in `ControlPanel.tsx`
- Modify visualization in `SimulationArea.tsx`
- Extend feedback in `FeedbackPanel.tsx`

## 📄 License

This is a prototype project. Adjust licensing as needed for your use case.

