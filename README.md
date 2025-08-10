# Profile App

A modern, responsive profile management application built with React, TypeScript, and Tailwind CSS.

## Features

- **Profile View**: Display comprehensive profile information including personal details, contact information, social links, skills, experience, and education
- **Profile Edit**: Full-featured form for updating profile information with real-time validation
- **Responsive Design**: Beautiful, modern UI that works on desktop and mobile devices
- **TypeScript**: Full type safety throughout the application
- **Modern Stack**: Built with React 18, Vite, and Tailwind CSS

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── ProfileView.tsx # Profile display component
│   └── ProfileEdit.tsx # Profile editing form
├── contexts/           # React contexts
│   └── ProfileContext.tsx # Profile state management
├── types/              # TypeScript type definitions
│   └── profile.ts      # Profile-related types
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Features in Detail

### Profile View
- Displays comprehensive profile information
- Responsive layout with beautiful cards
- Social media links with platform-specific styling
- Skills displayed as interactive tags
- Experience and education sections with timeline layout
- Contact information with clickable links

### Profile Edit
- Form validation and error handling
- Real-time form updates
- Skills management (add/remove)
- Social media link management
- Responsive form layout
- Loading states and user feedback

### State Management
- Centralized profile state using React Context
- Optimistic updates for better UX
- Loading and error states
- Mock API calls (easily replaceable with real backend)

## Customization

### Styling
The application uses Tailwind CSS for styling. You can customize the design by:

1. Modifying the `tailwind.config.js` file
2. Updating the custom CSS classes in `src/index.css`
3. Changing the color scheme in the Tailwind config

### Adding Features
To add new features:

1. **New Profile Fields**: Update the `Profile` interface in `src/types/profile.ts`
2. **New Components**: Create components in the `src/components/` directory
3. **New Routes**: Add routes in `src/App.tsx`

### Backend Integration
Currently, the app uses mock data. To integrate with a real backend:

1. Replace the mock API calls in `src/contexts/ProfileContext.tsx`
2. Update the data fetching logic in the `loadProfile` and `updateProfile` functions
3. Add proper error handling for API calls

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you have any questions or need help, please open an issue in the repository.