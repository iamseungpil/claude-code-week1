# UIGen Project - Claude Code Study Week 1

## Project Overview
A React Component Generator (UIGen) that allows users to create React components through AI-powered chat interface. Built with Next.js 15, React 19, and Tailwind CSS.

## Tech Stack
- **Framework**: Next.js 15.3.3 with Turbopack
- **UI**: React 19, Tailwind CSS 4, Radix UI components
- **Editor**: Monaco Editor for code editing
- **AI**: Anthropic AI SDK for chat functionality
- **Database**: Prisma with SQLite
- **Auth**: Custom JWT-based authentication

## Architecture

### Key Components
- `src/app/main-content.tsx` - Main layout with resizable panels
- `src/components/HeaderActions.tsx` - Header toolbar with file actions
- `src/components/CommandPalette.tsx` - Cmd/Ctrl+K command palette
- `src/lib/contexts/file-system-context.tsx` - Virtual file system state
- `src/lib/contexts/chat-context.tsx` - Chat state management

### Virtual File System
The app uses an in-memory virtual file system (`VirtualFileSystem` class) that:
- Stores files as a Map<path, content>
- Supports create, update, delete, rename operations
- Can be serialized/deserialized for persistence

## Week 1 Challenge Implementation

### Stage 1: Clear All Files Button
**Location**: `src/components/HeaderActions.tsx`
- Added "Clear All" button with Trash2 icon
- Implemented confirmation dialog using Radix Dialog
- Uses `reset()` from FileSystemContext to clear all files

### Stage 2: Download as ZIP
**Location**: `src/components/HeaderActions.tsx`
- Added "Download ZIP" button with Download icon
- Uses JSZip library to create ZIP archive
- Downloads all files from virtual file system as project.zip

### Stage 3: Command Palette (Cmd/Ctrl+K)
**Location**: `src/components/CommandPalette.tsx`
- Global keyboard shortcut listener for Cmd/Ctrl+K
- Uses cmdk library with CommandDialog from shadcn/ui
- Actions available:
  - New Design
  - Download as ZIP
  - Clear All Files
  - Switch to Preview/Code view
  - Sign Out

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run tests
npm test

# Database setup
npm run setup

# Reset database
npm run db:reset
```

## Key Learnings

### 1. Context API for State Management
Using React Context for file system state allows components throughout the app to access and modify files without prop drilling.

### 2. Radix UI Components
Radix provides unstyled, accessible primitives that work well with Tailwind CSS for building custom UI components.

### 3. cmdk Library
The cmdk library provides an excellent foundation for command palette functionality, with built-in fuzzy search and keyboard navigation.

### 4. JSZip for Client-side ZIP
JSZip allows creating ZIP archives entirely in the browser, useful for downloading multiple files without server-side processing.

## Known Issues
- None currently

## File Structure
```
src/
├── app/
│   ├── [projectId]/page.tsx  # Project page
│   ├── main-content.tsx      # Main layout
│   └── page.tsx              # Home page
├── components/
│   ├── auth/                 # Auth components
│   ├── chat/                 # Chat interface
│   ├── editor/               # Code editor, file tree
│   ├── preview/              # Live preview
│   ├── ui/                   # shadcn/ui components
│   ├── CommandPalette.tsx    # Cmd+K palette
│   └── HeaderActions.tsx     # Header toolbar
├── lib/
│   ├── contexts/             # React contexts
│   ├── tools/                # File manager tools
│   └── transform/            # JSX transformer
└── actions/                  # Server actions
```
