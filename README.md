# DSA Visualizer

An interactive Data Structures and Algorithms (DSA) visualization tool built with **React** and **Blazor WebAssembly**. This project aims to help developers and students understand the inner workings of common data structures through dynamic animations and interactive controls.

## 🚀 Features

- **Interactive Visualizations**: Perform operations like Push, Pop, Enqueue, Dequeue, Insert, and Delete in real-time.
- **Dynamic Animations**: Smooth transitions and highlights to show data movement and pointer updates.
- **Dual Implementation**: Available in both modern React (TypeScript) and Blazor WebAssembly (.NET 8).
- **Responsive Design**: Premium UI built with Tailwind CSS, featuring dark mode support and a polished dashboard.

## 📊 Visualized Data Structures

- **Stack**: LIFO operations with top pointer visualization.
- **Queue**: FIFO operations with front and rear pointers.
- **Circular Queue**: Space-efficient queue implementation.
- **Priority Queue**: Data organization based on priority levels.
- **Linked Lists**:
  - Singly Linked List
  - Doubly Linked List
  - Circular Singly Linked List
  - Circular Doubly Linked List

## 🛠️ Technology Stack

### React Version
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite

### Blazor Version
- **Framework**: Blazor WebAssembly (.NET 8)
- **Language**: C#
- **Styling**: Tailwind CSS / Vanilla CSS
- **Icons**: Bootstrap Icons

## 📁 Project Structure

```text
DSA-Visualizer/
├── src/                # React (Vite) source code
│   ├── components/     # React DSA components
│   └── App.tsx         # React entry point
├── DSA-Visualizer/     # .NET Solution folder
│   └── DSA-Visualizer.Blazor/ # Blazor WebAssembly project
│       ├── Pages/      # Blazor DSA components (.razor)
│       └── wwwroot/    # Static assets and CSS
└── package.json        # React dependencies
```

## 🚦 Getting Started

### Running the React Version
1. Navigate to the root directory.
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

### Running the Blazor Version
1. Open `DSA-Visualizer/DSA-Visualizer.sln` in Visual Studio or JetBrains Rider.
2. Set `DSA-Visualizer.Blazor` as the startup project.
3. Press `F5` to run.
4. Alternatively, use the CLI: `dotnet run --project DSA-Visualizer/DSA-Visualizer.Blazor`

## 🎨 Design Aesthetics
The project uses a premium, modern design language with:
- Glassmorphism effects
- Vibrant gradients
- Smooth micro-animations
- Curated HSL color palettes
