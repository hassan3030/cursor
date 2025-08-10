import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import { Profile, ProfileFormData } from '../types/profile'

interface ProfileState {
  profile: Profile | null
  loading: boolean
  error: string | null
}

type ProfileAction =
  | { type: 'SET_PROFILE'; payload: Profile }
  | { type: 'UPDATE_PROFILE'; payload: Partial<Profile> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET_PROFILE' }

const initialState: ProfileState = {
  profile: null,
  loading: false,
  error: null,
}

const profileReducer = (state: ProfileState, action: ProfileAction): ProfileState => {
  switch (action.type) {
    case 'SET_PROFILE':
      return {
        ...state,
        profile: action.payload,
        loading: false,
        error: null,
      }
    case 'UPDATE_PROFILE':
      return {
        ...state,
        profile: state.profile ? { ...state.profile, ...action.payload } : null,
        loading: false,
        error: null,
      }
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload,
      }
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false,
      }
    case 'RESET_PROFILE':
      return initialState
    default:
      return state
  }
}

interface ProfileContextType {
  state: ProfileState
  dispatch: React.Dispatch<ProfileAction>
  updateProfile: (data: ProfileFormData) => void
  loadProfile: () => void
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export const useProfile = () => {
  const context = useContext(ProfileContext)
  if (context === undefined) {
    throw new Error('useProfile must be used within a ProfileProvider')
  }
  return context
}

interface ProfileProviderProps {
  children: ReactNode
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(profileReducer, initialState)

  const loadProfile = () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    // Simulate API call - in a real app, this would fetch from your backend
    setTimeout(() => {
      const mockProfile: Profile = {
        id: '1',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        bio: 'Passionate software developer with 5+ years of experience building modern web applications. I love working with React, TypeScript, and Node.js.',
        location: 'San Francisco, CA',
        website: 'https://johndoe.dev',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        socialLinks: {
          twitter: 'https://twitter.com/johndoe',
          linkedin: 'https://linkedin.com/in/johndoe',
          github: 'https://github.com/johndoe',
          instagram: 'https://instagram.com/johndoe',
        },
        skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'Docker'],
        experience: [
          {
            id: '1',
            title: 'Senior Software Engineer',
            company: 'Tech Corp',
            location: 'San Francisco, CA',
            startDate: '2022-01-01',
            current: true,
            description: 'Leading development of customer-facing web applications using React and Node.js.',
          },
          {
            id: '2',
            title: 'Software Engineer',
            company: 'Startup Inc',
            location: 'San Francisco, CA',
            startDate: '2020-03-01',
            endDate: '2021-12-31',
            current: false,
            description: 'Built and maintained multiple web applications using modern JavaScript frameworks.',
          },
        ],
        education: [
          {
            id: '1',
            degree: 'Bachelor of Science',
            institution: 'University of California',
            field: 'Computer Science',
            startDate: '2016-09-01',
            endDate: '2020-05-01',
            current: false,
            description: 'Graduated with honors. Focused on software engineering and web development.',
          },
        ],
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }
      
      dispatch({ type: 'SET_PROFILE', payload: mockProfile })
    }, 1000)
  }

  const updateProfile = (data: ProfileFormData) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    // Simulate API call - in a real app, this would update your backend
    setTimeout(() => {
      if (state.profile) {
        const updatedProfile: Profile = {
          ...state.profile,
          ...data,
          updatedAt: new Date().toISOString(),
        }
        dispatch({ type: 'UPDATE_PROFILE', payload: updatedProfile })
      }
    }, 1000)
  }

  const value: ProfileContextType = {
    state,
    dispatch,
    updateProfile,
    loadProfile,
  }

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  )
}